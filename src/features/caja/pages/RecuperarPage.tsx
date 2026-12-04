import { CircleCheck, Mail, Wallet } from "lucide-react";
import Link from "next/link";
import { enviarSolicitudPersonal } from "../../../server/auth/recuperacion-personal-actions";
import {
  BotonSolicitudClave,
  ErrorSolicitudClave,
} from "../../personal/ControlesSolicitudClave";
import styles from "../styles/RecuperarPage.module.css";

// Acción compartida del personal: guarda la solicitud y avisa al administrador.
// bind() fija el cargo "CAJA" para que el formulario solo envíe el correo.
const enviarSolicitudCaja = enviarSolicitudPersonal.bind(null, "CAJA");

// Pantalla para pedir el cambio de contraseña de una cuenta de caja.
// enviada: true después de enviar. error: llega en la URL si algo falló.
export function RecuperarPage({
  enviada,
  error,
}: {
  enviada: boolean;
  error?: string;
}) {
  return (
    <main className={styles.page}>
      <div className={styles.tarjeta}>
        <p className={styles.etiqueta}>
          <Wallet size={14} aria-hidden="true" />
          Panel de caja
        </p>
        <h1>
          Solicitar cambio de <span className={styles.acento}>contraseña</span>
        </h1>

        {/* Después de enviar se muestra la confirmación; antes, el formulario */}
        {/* La confirmación no revela si hay una cuenta activa con ese correo. */}
        {enviada ? (
          <p className={styles.confirmacion} role="status">
            <CircleCheck size={20} aria-hidden="true" />
            Si tu correo corresponde a una cuenta activa, el administrador de tu
            restaurante recibirá la solicitud.
          </p>
        ) : (
          <>
            <p className={styles.subtitulo}>
              Tu administrador debe autorizar el cambio de contraseña.
            </p>

            <form className={styles.formulario} action={enviarSolicitudCaja}>
              <label htmlFor="correo-recuperacion">Correo electrónico</label>
              {/* Si el correo es inválido, aria-describedby enlaza el campo con el mensaje de ErrorSolicitudClave para el lector de pantalla. */}
              <div className={styles.entradaConIcono}>
                <Mail size={18} aria-hidden="true" />
                <input
                  id="correo-recuperacion"
                  name="correo"
                  type="email"
                  autoComplete="username"
                  placeholder="caja@arepique.com"
                  maxLength={254}
                  aria-invalid={error === "correo" || undefined}
                  aria-describedby={
                    error === "correo" ? "error-recuperacion" : undefined
                  }
                  required
                />
              </div>

              {/* Mensaje de error y botón compartidos por todo el personal */}
              <ErrorSolicitudClave error={error} />
              <BotonSolicitudClave className={styles.boton} />
            </form>
          </>
        )}

        {/* Enlace para volver al login */}
        <Link href="/caja/login" className={styles.volver}>
          Volver al inicio de sesión
        </Link>
      </div>
    </main>
  );
}
