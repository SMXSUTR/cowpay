"use client";

import { createAuthClient } from "better-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode, type SubmitEvent } from "react";
import styles from "../styles/RecuperarPage.module.css";

const auth = createAuthClient({ basePath: "/api/auth/admin" });

// La solicitud y el cambio de contraseña comparten esta estructura. `children` contiene el formulario o el mensaje de resultado.
function PantallaRecuperacion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <main className={styles.pagina}>
      <div className={styles.imagen} aria-hidden="true" />
      <section className={styles.lado} aria-labelledby="titulo-recuperacion">
        <div className={styles.tarjeta}>
          <Image
            src="/media/compartido/logo-cowpay-removebg.png"
            alt="CowPay"
            loading="eager"
            width={120}
            height={33}
            className={styles.logo}
          />
          <h1 className={styles.titulo} id="titulo-recuperacion">{titulo}</h1>
          {children}
          <Link href="/admin/login" className={styles.enlace}>Volver a iniciar sesión</Link>
        </div>
      </section>
    </main>
  );
}

export function RecuperarPage() {
  const [enviando, setEnviando] = useState(false);
  const [solicitado, setSolicitado] = useState(false);
  const [error, setError] = useState("");

  async function pedirEnlace(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const email = String(new FormData(evento.currentTarget).get("email") ?? "").trim().toLowerCase();
    setError("");
    setEnviando(true);

    try {
      // El destino indica a Better Auth qué pantalla debe abrir el usuario al seguir el enlace del correo.
      const respuesta = await auth.requestPasswordReset({
        email,
        redirectTo: new URL("/admin/restablecer", window.location.origin).href,
      });
      if (respuesta.error) {
        setError("No pudimos procesar la solicitud. Inténtalo de nuevo.");
        return;
      }
      // El mensaje de confirmación es el mismo exista o no la cuenta, para preservar la privacidad.
      setSolicitado(true);
    } catch {
      setError("No pudimos conectar con el servidor. Inténtalo de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <PantallaRecuperacion titulo="Recuperar contraseña">
      {solicitado ? (
        <p role="status" className={styles.mensaje}>
          Si existe una cuenta con ese correo, recibirás un enlace para cambiar tu contraseña. Revisa también la carpeta de spam.
        </p>
      ) : (
        <>
          <p className={styles.subtitulo}>Ingresa el correo de tu cuenta de administrador.</p>
          <form className={styles.formulario} method="post" onSubmit={pedirEnlace}>
            <div className={styles.campo}>
              <label htmlFor="correo">Correo electrónico</label>
              <input id="correo" name="email" type="email" autoComplete="email" required />
            </div>
            <button type="submit" className={styles.boton} disabled={enviando}>
              {enviando ? "Solicitando enlace…" : "Enviar enlace de recuperación"}
            </button>
          </form>
          {error && <p role="alert" className={styles.error}>{error}</p>}
        </>
      )}
    </PantallaRecuperacion>
  );
}

export function RestablecerPage({ token }: { token?: string }) {
  const [guardando, setGuardando] = useState(false);
  const [actualizado, setActualizado] = useState(false);
  const [error, setError] = useState("");

  // La interfaz compara la confirmación y Better Auth valida el token al guardar la contraseña.
  async function guardarClave(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const newPassword = String(datos.get("password") ?? "");
    if (newPassword !== datos.get("confirmar")) {
      setError("Las contraseñas deben coincidir.");
      return;
    }
    setError("");
    setGuardando(true);

    try {
      const respuesta = await auth.resetPassword({ token, newPassword });
      if (respuesta.error) {
        setError(respuesta.error.code === "INVALID_TOKEN"
          ? "El enlace venció o ya se usó. Solicita uno nuevo."
          : "No pudimos guardar la contraseña. Inténtalo de nuevo.");
        return;
      }
      setActualizado(true);
    } catch {
      setError("No pudimos conectar con el servidor. Inténtalo de nuevo.");
    } finally {
      setGuardando(false);
    }
  }

  // Tras guardar la clave se reemplaza el formulario por una confirmación dentro de la misma plantilla.
  if (actualizado) {
    return (
      <PantallaRecuperacion titulo="Contraseña actualizada">
        <p className={styles.mensaje} role="status">Ya puedes iniciar sesión con tu nueva contraseña.</p>
      </PantallaRecuperacion>
    );
  }

  return (
    <PantallaRecuperacion titulo={token ? "Elige una contraseña nueva" : "Enlace no disponible"}>
      {token ? (
        <form className={styles.formulario} method="post" onSubmit={guardarClave}>
          <div className={styles.campo}>
            <label htmlFor="clave">Nueva contraseña</label>
            <input id="clave" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required />
          </div>
          <div className={styles.campo}>
            <label htmlFor="confirmar">Confirmar contraseña</label>
            <input id="confirmar" name="confirmar" type="password" autoComplete="new-password" minLength={8} maxLength={128} required />
          </div>
          <button type="submit" className={styles.boton} disabled={guardando}>
            {guardando ? "Guardando…" : "Guardar contraseña"}
          </button>
          {error && <p role="alert" className={styles.error}>{error}</p>}
        </form>
      ) : (
        <p className={styles.subtitulo}>El enlace es inválido o ya venció.</p>
      )}
      <Link href="/admin/recuperar" className={styles.enlace}>Solicitar otro enlace</Link>
    </PantallaRecuperacion>
  );
}
