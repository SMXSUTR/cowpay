"use client";

import { createAuthClient } from "better-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import styles from "../styles/RecuperarPage.module.css";

const auth = createAuthClient({ basePath: "/api/auth/superadmin" });

export function RecuperarPage() {
  // El estado de React muestra el resultado en la misma pantalla y deshabilita el botón mientras se envía la solicitud.
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function pedirEnlace(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("email") ?? "").trim();

    setMensaje("");
    setEnviando(true);

    try {
      // El cliente llama a Better Auth, que administra el token de recuperación. `redirectTo` indica dónde continuará el usuario.
      const { error } = await auth.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/superadmin/restablecer`,
      });

      // El mensaje de confirmación evita revelar si el correo pertenece a una cuenta.
      setMensaje(
        error
          ? "No pudimos procesar la solicitud. Intenta de nuevo."
          : "Si hay una cuenta con ese correo, recibirás un enlace.",
      );
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className={styles.pagina}>
      <section className={styles.imagen} aria-hidden="true" />

      <section className={styles.lado}>
        <div className={styles.tarjeta}>
          <Image
            src="/media/compartido/logo-cowpay-removebg.png"
            alt="CowPay"
            loading="eager"
            width={120}
            height={33}
            className={styles.logo}
          />

          <h1 className={styles.titulo}>Recuperar contraseña</h1>
          <p className={styles.subtitulo}>
            Ingresa tu correo y te enviaremos un enlace para restablecer tu
            contraseña.
          </p>

          <form
            className={styles.formulario}
            method="post"
            onSubmit={pedirEnlace}
          >
            <div className={styles.campo}>
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="superadmin@cowpay.com"
                required
              />
            </div>

            <button
              type="submit"
              className={styles.boton}
              disabled={enviando}
            >
              {enviando ? "Enviando..." : "Enviar enlace de recuperación"}
            </button>

            {mensaje && (
              <p className={styles.mensaje} role="status">
                {mensaje}
              </p>
            )}
          </form>

          <Link href="/superadmin/login" className={styles.enlace}>
            Volver a iniciar sesión
          </Link>
        </div>
      </section>
    </main>
  );
}
