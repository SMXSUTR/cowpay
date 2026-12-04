"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { cargosPersonal, esCargoPersonal, type CargoPersonal } from "../../features/personal/cargos";
import { notificarCambioDeClavePersonal } from "./correo-restablecimiento";
import { restablecerClavePersonal, solicitarClavePersonal } from "./gestion-personal";

// Los formularios de recuperación de caja, cocina y mesero llaman esta acción con su cargo.
export async function enviarSolicitudPersonal(cargo: CargoPersonal, datos: FormData) {
  if (!esCargoPersonal(cargo)) return;
  const ruta = `${cargosPersonal[cargo].ruta}/recuperar`;
  const correo = datos.get("correo");
  const email = typeof correo === "string" ? correo.trim().toLowerCase() : "";

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    redirect(`${ruta}?error=correo`);
  }

  // solicitarClavePersonal busca una cuenta activa y registra la solicitud para su Admin.
  try {
    await solicitarClavePersonal(cargo, email);
  } catch {
    console.error("No se pudo registrar una solicitud de recuperación del personal.");
    redirect(`${ruta}?error=envio`);
  }

  // Muestra el mismo resultado con un correo existente o desconocido para proteger la lista de cuentas.
  redirect(`${ruta}?enviada=1`);
}

// La página /personal/restablecer pasa el token del enlace y los campos de la nueva clave.
export async function completarRestablecimientoPersonal(token: string, datos: FormData) {
  const clave = datos.get("clave");
  const confirmacion = datos.get("confirmacion");

  if (typeof token !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
    redirect("/personal/restablecer?estado=enlace");
  }

  if (typeof clave !== "string" || clave.length < 8 || clave.length > 128 || clave !== confirmacion) {
    redirect(`/personal/restablecer?token=${token}&estado=clave`);
  }

  // El servicio verifica el token en Prisma y devuelve la cuenta si pudo guardar la clave.
  const cuenta = await restablecerClavePersonal(token, clave).catch(() => {
    console.error("No se pudo restablecer la contraseña del personal.");
    return undefined;
  });

  if (cuenta === undefined) redirect(`/personal/restablecer?token=${token}&estado=error`);
  if (!cuenta) redirect("/personal/restablecer?estado=enlace");

  // El cambio de contraseña ya quedó guardado. El correo solo lo notifica.
  after(async () => {
    if (!(await notificarCambioDeClavePersonal(cuenta.email))) {
      console.error("No se pudo enviar la notificación de cambio de contraseña del personal.");
    }
  });
  redirect(`/personal/restablecer?estado=listo&cargo=${cuenta.cargo}`);
}
