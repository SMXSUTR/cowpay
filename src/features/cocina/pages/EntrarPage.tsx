"use client";

import { createAuthClient } from "better-auth/react";
import {
  CircleAlert,
  Eye,
  EyeOff,
  Info,
  LockKeyhole,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { PresentacionCocina } from "../components/PresentacionCocina";
import styles from "../styles/EntrarPage.module.css";

// Cliente de Better Auth para las cuentas de cocina.
const auth = createAuthClient({ basePath: "/api/auth/cocina" });

// Inicio de sesión de cocina: foto a la izquierda y formulario a la derecha.
export function EntrarPage() {
  // mensaje: error que ve el usuario. enviando: desactiva el botón mientras espera.
  // verContrasena: controla el ojo para mostrar u ocultar la contraseña.
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [verContrasena, setVerContrasena] = useState(false);

  // Envía el correo y la contraseña a Better Auth.
  async function iniciarSesion(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    // Lee los campos del formulario por su atributo name.
    const datos = new FormData(evento.currentTarget);
    // Quita espacios del correo y conserva la contraseña exactamente como se escribió.
    const email = String(datos.get("correo") ?? "").trim();
    const password = String(datos.get("password") ?? "");
    const rememberMe = datos.get("mantenerSesion") === "on";

    setMensaje("");
    setEnviando(true);

    try {
      // rememberMe viene de la casilla "Recordarme": mantiene la sesión abierta más tiempo.
      const { error } = await auth.signIn.email({
        email,
        password,
        rememberMe,
      });

      if (error) {
        // 401 = la cuenta no existe o la contraseña no coincide.
        if (error.status === 401) {
          setMensaje("Correo o contraseña incorrectos. Intenta de nuevo.");
        } else if (error.status === 429) {
          // Better Auth limita los intentos seguidos para frenar ataques.
          setMensaje("Demasiados intentos seguidos. Espera un momento.");
        } else {
          setMensaje("No pudimos iniciar sesión. Intenta de nuevo.");
        }
        return;
      }

      // Inicio correcto: carga el panel para que el servidor lea la sesión nueva.
      window.location.assign("/cocina");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      // finally se ejecuta al salir de esta operación, incluso cuando Better Auth devuelve un error.
      setEnviando(false);
    }
  }

  return (
    <main className={styles.page}>
      {/* Panel izquierdo con la foto (componente aparte) */}
      <PresentacionCocina />

      <section className={styles.acceso}>
        <div className={styles.contenido}>
          <h2>
            Ingresar como{" "}
            <span className={styles.acentoFormulario}>cocina</span>
          </h2>
          <p className={styles.subtitulo}>
            Usa el correo y la contraseña que te dio el administrador del
            restaurante.
          </p>

          <form
            className={styles.formulario}
            method="post"
            onSubmit={iniciarSesion}
          >
            <div className={styles.campo}>
              <label htmlFor="correo">Correo electrónico</label>
              <div className={styles.entradaConIcono}>
                <Mail size={18} aria-hidden="true" />
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  autoComplete="username"
                  placeholder="cocina@arepique.com"
                  required
                />
              </div>
            </div>

            <div className={styles.campo}>
              <label htmlFor="contrasena">Contraseña</label>
              <div className={styles.entradaConIcono}>
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="contrasena"
                  name="password"
                  type={verContrasena ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Escribe tu contraseña"
                  required
                />
                {/* Muestra u oculta lo que se escribió en la contraseña */}
                <button
                  type="button"
                  className={styles.botonOjo}
                  onClick={() => setVerContrasena(!verContrasena)}
                  aria-label={
                    verContrasena ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  aria-pressed={verContrasena}
                >
                  {verContrasena ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* "Recordarme" a la izquierda y el enlace de recuperar a la derecha */}
            <div className={styles.opciones}>
              <label className={styles.recordar}>
                <input type="checkbox" name="mantenerSesion" defaultChecked />
                Recordarme
              </label>
              <Link href="/cocina/recuperar" className={styles.recuperar}>
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            {/* Mensaje de error. role="alert" hace que el lector de pantalla lo lea */}
            <div role="alert" className={styles.error}>
              {mensaje && (
                <>
                  <CircleAlert size={18} aria-hidden="true" />
                  {mensaje}
                </>
              )}
            </div>

            {/* Botón principal: se desactiva mientras inicia sesión para no enviar dos veces */}
            <button
              type="submit"
              className={styles.botonEntrar}
              disabled={enviando}
            >
              {enviando ? "Iniciando sesión…" : "Iniciar sesión"}
            </button>
          </form>

          {/* Recordatorio de cómo recuperar la clave */}
          <p className={styles.aviso}>
            <Info size={16} aria-hidden="true" />
            Si olvidaste tu clave, pídele el cambio al administrador del
            restaurante. Por seguridad, cocina no puede restablecerla sola.
          </p>
        </div>
      </section>
    </main>
  );
}
