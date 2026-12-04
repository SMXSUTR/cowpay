import { after } from "next/server";
import nodemailer from "nodemailer";

export async function enviarCorreoDeClave(email: string, subject: string, text: string) {
  const usuario = process.env.GMAIL_SMTP_USER?.trim();
  const clave = process.env.GMAIL_SMTP_APP_PASSWORD?.replace(/\s/g, "");

  // Si alguien configura Gmail a medias, devuelve un error explícito de configuración.
  if (usuario || clave) {
    if (!usuario || !clave) return "correo-config";
    return enviarPorGmail(usuario, clave, email, subject, text);
  }

  return enviarPorResend(email, subject, text);
}

async function enviarPorGmail(usuario: string, clave: string, email: string, subject: string, text: string) {
  try {
    // Gmail recibe el mensaje por una conexión cifrada. Si no responde, hay un tiempo límite.
    const transporte = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: usuario, pass: clave },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    // La aceptación por el servidor SMTP no confirma que el mensaje llegó a la bandeja de entrada.
    const envio = await transporte.sendMail({
      from: { name: "CowPay", address: usuario },
      to: email,
      subject,
      text,
    });
    return envio.accepted.length ? "enviado" : "correo-error";
  } catch (error) {
    const fallo = error as { code?: string; responseCode?: number } | null;
    if (fallo?.code === "EAUTH") return "correo-credenciales";
    if (fallo?.responseCode === 452) return "correo-limite";
    if (["ECONNECTION", "ETIMEDOUT", "ESOCKET", "EDNS", "ETLS"].includes(fallo?.code ?? "")) {
      return "correo-conexion";
    }
    return "correo-error";
  }
}

async function enviarPorResend(email: string, subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return "correo-config";

  // Si usamos Resend, fetch manda el correo a ese servicio con una petición web.
  try {
    const respuesta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL?.trim() || "CowPay <onboarding@resend.dev>",
        to: email, subject, text,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    // HTTP 429 indica límite de envío. Los 5xx indican una falla del proveedor.
    if (respuesta.ok) return "enviado";
    if (respuesta.status === 429) return "correo-limite";
    if (respuesta.status >= 500) return "correo-conexion";

    const error: { name?: string; message?: string } | null = await respuesta.json().catch(() => null);
    const mensaje = String(error?.message ?? "");

    if (respuesta.status === 403 && error?.name === "validation_error") {
      if (/can only send testing emails/i.test(mensaje)) return "correo-prueba";
      if (/domain is not verified/i.test(mensaje)) return "correo-dominio";
    }

    if (
      respuesta.status === 401 ||
      /api key is invalid/i.test(mensaje) ||
      error?.name === "restricted_api_key" ||
      error?.name === "suspended_api_key" ||
      error?.name === "invalid_permission"
    ) {
      return "correo-credenciales";
    }

    return "correo-error";
  } catch (error) {
    console.error("No se pudo conectar con Resend", {
      nombre: error instanceof Error ? error.name : "Error",
      mensaje: error instanceof Error ? error.message : String(error),
    });
    return "correo-conexion";
  }
}

export async function notificarCambioDeClavePersonal(email: string) {
  // Este aviso confirma el cambio de clave después de cerrar sesiones.
  const resultado = await enviarCorreoDeClave(
    email,
    "Se cambió tu contraseña de CowPay",
    "Se cambió la contraseña de tu cuenta de personal y se cerraron tus sesiones abiertas. Si no esperabas este cambio, contacta al administrador de tu restaurante.",
  );
  return resultado === "enviado";
}

export async function enviarCorreoRestablecimiento({
  user,
  url,
}: {
  user: { email?: string };
  url: string;
}) {
  // Better Auth entrega al usuario y la URL que incluye el token temporal.
  const email = user.email;
  if (!email) return;

  // Envía el correo después de responder para que la respuesta pública no dependa del envío.
  after(async () => {
    const resultado = await enviarCorreoDeClave(email, "Restablecer contraseña de CowPay",
      `Abre este enlace para elegir una contraseña nueva:\n${url}\n\nSi no pediste este cambio, puedes ignorar el correo.`);
    if (resultado !== "enviado") console.error("No se pudo enviar el correo de recuperación.", resultado);
  });
}
