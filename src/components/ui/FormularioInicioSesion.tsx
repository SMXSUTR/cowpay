"use client";

import { createAuthClient } from "better-auth/react";
import { CircleAlert, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import styles from "./FormularioInicioSesion.module.css";

// Los dos paneles comparten el formulario y envían las credenciales a rutas de acceso distintas.
const clientes = {
  admin: createAuthClient({ basePath: "/api/auth/admin" }),
  superadmin: createAuthClient({ basePath: "/api/auth/superadmin" }),
};

// keyof toma las claves de clientes: "admin" y "superadmin".
type Area = keyof typeof clientes;

export function FormularioInicioSesion({ area, ejemploCorreo }: { area: Area; ejemploCorreo: string }) {
  // Cambiar el estado vuelve a renderizar el campo con el tipo y el ícono adecuados.
  const [claveVisible, setClaveVisible] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const IconoOjo = claveVisible ? EyeOff : Eye;

  async function iniciarSesion(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    // currentTarget es el <form> del evento. FormData busca correo y clave por name.
    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("correo") ?? "").trim();
    const password = String(datos.get("clave") ?? "");

    setMensaje("");
    setEnviando(true);
    try {
      // El mismo formulario elige su cliente de autenticación según la prop area.
      const { error } = await clientes[area].signIn.email({ email, password });
      if (error) {
        setMensaje(error.status === 401
          ? "Correo o contraseña incorrectos. Intenta de nuevo."
          : "No pudimos iniciar sesión. Intenta de nuevo.");
        return;
      }

      // Si Better Auth inició la sesión, el navegador abre el panel de ese cargo.
      window.location.assign(`/${area}`);
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <form className={styles.formulario} method="post" onSubmit={iniciarSesion}>
        <div className={styles.campo}>
          <label htmlFor="correo">Correo electrónico</label>
          <div className={styles.entrada}>
            <Mail size={18} aria-hidden="true" />
            <input
              id="correo"
              name="correo"
              type="email"
              placeholder={ejemploCorreo}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
            />
          </div>
        </div>

        <div className={styles.campo}>
          <label htmlFor="clave">Contraseña</label>
          <div className={styles.entrada}>
            <LockKeyhole size={18} aria-hidden="true" />
            <input
              id="clave"
              name="clave"
              type={claveVisible ? "text" : "password"}
              placeholder="Escribe tu contraseña"
              autoComplete="current-password"
              autoCapitalize="none"
              spellCheck={false}
              required
            />
            <button
              type="button"
              className={styles.visibilidad}
              aria-controls="clave"
              aria-label={claveVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
              onClick={() => setClaveVisible((visible) => !visible)}
            >
              <IconoOjo size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {mensaje && (
          <p className={styles.error} role="alert">
            <CircleAlert size={18} aria-hidden="true" />
            {mensaje}
          </p>
        )}
        <button type="submit" className={styles.boton} disabled={enviando}>
          {enviando ? "Iniciando sesión…" : "Iniciar sesión"}
        </button>
      </form>
      <Link href={`/${area}/recuperar`} className={styles.enlace}>
        ¿Olvidaste tu contraseña?
      </Link>
    </>
  );
}
