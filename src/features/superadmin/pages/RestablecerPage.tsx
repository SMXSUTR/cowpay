"use client";

import { createAuthClient } from "better-auth/react";
import { LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import campoConIcono from "../../personal/CampoConIcono.module.css";
import styles from "../styles/RestablecerPage.module.css";

const auth = createAuthClient({ basePath: "/api/auth/superadmin" });

export function RestablecerPage({ token }: { token?: string }) {
  // El estado local conserva los avisos y evita otro envío mientras `resetPassword` está pendiente.
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);

  // Better Auth valida el token y guarda la clave. Al terminar, se reemplaza la URL del enlace con el acceso.
  async function guardarContrasena(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const newPassword = String(datos.get("password") ?? "");

    setMensaje("");
    setGuardando(true);

    try {
      const { error } = await auth.resetPassword({ token, newPassword });

      if (error) {
        setMensaje("No pudimos guardar la contraseña. Revisa el enlace o pide otro.");
        return;
      }

      window.location.replace("/superadmin/login");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <main className={styles.pagina}>
      <section className={styles.tarjeta} aria-labelledby="titulo-restablecer">
        <Image
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="CowPay"
          loading="eager"
          width={120}
          height={33}
          className={styles.logo}
        />
        {/* La presencia del token habilita el formulario. El servidor todavía debe comprobar su validez al recibirlo. */}
        {token ? (
          <>
            <h1 className={styles.titulo} id="titulo-restablecer">
              Elige una <span className={styles.acento}>contraseña nueva</span>
            </h1>
            <p className={styles.subtitulo}>Usa al menos 8 caracteres.</p>
            <form className={styles.formulario} method="post" onSubmit={guardarContrasena}>
              <div className={styles.campo}>
                <label htmlFor="password">Contraseña nueva</label>
                <div className={`${styles.entrada} ${campoConIcono.campo}`}>
                  <LockKeyhole size={18} aria-hidden="true" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={128}
                    required
                  />
                </div>
              </div>
              <button className={styles.boton} type="submit" disabled={guardando}>
                {guardando ? "Guardando…" : "Guardar contraseña"}
              </button>
              {mensaje && <p className={styles.error} role="alert">{mensaje}</p>}
            </form>
          </>
        ) : (
          <>
            <h1 className={styles.titulo} id="titulo-restablecer">Enlace no disponible</h1>
            <p className={styles.subtitulo}>El enlace es inválido o ya venció.</p>
          </>
        )}
        <Link href="/superadmin/recuperar" className={styles.enlace}>Solicitar otro enlace</Link>
      </section>
    </main>
  );
}
