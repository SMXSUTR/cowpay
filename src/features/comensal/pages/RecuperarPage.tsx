"use client";

// Solicita a Better Auth un enlace para cambiar la contraseña. Después muestra la misma confirmación para cualquier correo aceptado.
import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { authComensalClient } from "../auth-client";
import { CampoAcceso } from "../components/CampoAcceso";
import { FormularioAcceso } from "../components/FormularioAcceso";
import { PresentacionAcceso } from "../components/PresentacionAcceso";
import styles from "../styles/EntrarPage.module.css";
import recuperar from "../styles/RecuperarPage.module.css";

async function solicitarEnlace(datos: FormData) {
  const email = String(datos.get("email") ?? "").trim().toLowerCase();
  // El enlace de retorno se construye con el origen de la página que abrió el usuario.
  const { error } = await authComensalClient.requestPasswordReset(
    { email, redirectTo: new URL("/restablecer", window.location.origin).href },
    { signal: AbortSignal.timeout(25_000) },
  );

  return error ? "No pudimos procesar la solicitud. Inténtalo de nuevo en un momento." : null;
}

export function RecuperarPage() {
  // El formulario se reemplaza por un aviso genérico cuando la API acepta la petición, sin confirmar que el correo tenga cuenta.
  const [solicitudRecibida, setSolicitudRecibida] = useState(false);

  return (
    <main className={recuperar.page}>
      <div className={recuperar.cabeceraMovil}>
        <PresentacionAcceso />
      </div>
      <section className={`${recuperar.tarjeta} ${recuperar.solicitud}`} aria-labelledby="titulo-recuperar">
        <Image
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="CowPay"
          width={953}
          height={262}
          className={recuperar.logo}
        />
        <div className={styles.contenido}>
          <h1 id="titulo-recuperar">Recuperar contraseña</h1>
          {solicitudRecibida ? (
            <p className={styles.aviso} role="status">
              Si hay una cuenta con ese correo, recibirás un enlace para cambiar tu contraseña.
              Revisa también la carpeta de spam.
            </p>
          ) : (
            <>
              <p>Ingresa el correo de tu cuenta para solicitar un enlace y crear una contraseña nueva.</p>
              <FormularioAcceso
                boton="Solicitar enlace"
                textoEnviando="Solicitando enlace…"
                alEnviar={solicitarEnlace}
                alCompletar={() => setSolicitudRecibida(true)}
              >
                <CampoAcceso
                  id="correo"
                  name="email"
                  etiqueta="Correo electrónico"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="send"
                  placeholder="correo@ejemplo.com"
                  icono={<Mail size={18} aria-hidden="true" />}
                />
              </FormularioAcceso>
            </>
          )}
          <footer className={styles.pieAcceso}>
            <Link href="/login" className={styles.volver}>Volver al inicio de sesión</Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
