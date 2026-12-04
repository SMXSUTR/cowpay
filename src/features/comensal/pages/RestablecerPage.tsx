"use client";

// Cambia la contraseña real con el token de recuperación. Distingue entre formulario disponible, enlace ausente y cambio confirmado.
import { LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { authComensalClient } from "../auth-client";
import { CampoAcceso } from "../components/CampoAcceso";
import { FormularioAcceso } from "../components/FormularioAcceso";
import { PresentacionAcceso } from "../components/PresentacionAcceso";
import styles from "../styles/EntrarPage.module.css";
import recuperar from "../styles/RecuperarPage.module.css";
import restablecer from "../styles/RestablecerPage.module.css";

export function RestablecerPage({ token }: { token?: string }) {
  // La ruta obtiene token desde la URL. Este estado se activa solo cuando Better Auth confirma el cambio.
  const [claveActualizada, setClaveActualizada] = useState(false);

  async function guardarClave(datos: FormData) {
    const { error } = await authComensalClient.resetPassword(
      { token, newPassword: String(datos.get("password") ?? "") },
      { signal: AbortSignal.timeout(25_000) },
    );

    // El servidor comprueba la validez del token al guardar la nueva contraseña.
    if (error?.code === "INVALID_TOKEN") {
      return "Este enlace venció o ya se usó. Solicita otro enlace para continuar.";
    }

    return error ? "No pudimos cambiar tu contraseña. Inténtalo de nuevo." : null;
  }

  return (
    <main className={recuperar.page}>
      <div className={recuperar.cabeceraMovil}>
        <PresentacionAcceso />
      </div>
      <section className={recuperar.tarjeta} aria-labelledby="titulo-restablecer">
        <Image
          src="/media/compartido/logo-cowpay-removebg.png"
          alt="CowPay"
          width={953}
          height={262}
          className={recuperar.logo}
        />
        <div className={styles.contenido}>
          {/* El resultado exitoso tiene prioridad, después viene el formulario con token y por último el aviso para pedir otro enlace. */}
          {claveActualizada ? (
            <>
              <h1 id="titulo-restablecer">Contraseña actualizada</h1>
              <p role="status">Ya puedes iniciar sesión con tu nueva contraseña.</p>
              <Link href="/login" className={`${styles.botonEntrar} ${restablecer.accion}`}>
                Iniciar sesión
              </Link>
            </>
          ) : token ? (
            <>
              <h1 id="titulo-restablecer">Elige una nueva contraseña</h1>
              <p>Usa al menos 8 caracteres.</p>
              <FormularioAcceso
                boton="Guardar contraseña"
                textoEnviando="Guardando contraseña…"
                alEnviar={guardarClave}
                alCompletar={() => setClaveActualizada(true)}
                confirmarClave
              >
                <CampoAcceso
                  id="clave"
                  name="password"
                  etiqueta="Nueva contraseña"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={128}
                  icono={<LockKeyhole size={18} aria-hidden="true" />}
                />
                <CampoAcceso
                  id="confirmar-clave"
                  name="confirmarClave"
                  etiqueta="Confirmar contraseña"
                  type="password"
                  autoComplete="new-password"
                  icono={<LockKeyhole size={18} aria-hidden="true" />}
                />
              </FormularioAcceso>
              <p className={restablecer.enlace}><Link href="/recuperar">Solicitar otro enlace</Link></p>
            </>
          ) : (
            <>
              <h1 id="titulo-restablecer">Este enlace no está disponible</h1>
              <p>Puede haber vencido o haberse usado. Pide otro para cambiar tu contraseña.</p>
              <Link href="/recuperar" className={`${styles.botonEntrar} ${restablecer.accion}`}>
                Solicitar otro enlace
              </Link>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
