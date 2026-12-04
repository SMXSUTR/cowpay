import styles from "../styles/RecuperarPage.module.css";
import Link from "next/link";
import { Mail } from "lucide-react";

// Maqueta del formulario. La ruta activa usa FormularioRecuperacion y su acción del servidor.
export function RecuperarPage() {
  return (
    <main className={styles.page}>
      {/* Esta maqueta deja action vacío. El envío real está en FormularioRecuperacion. */}
      <form className={styles.contenedor} action="">
        <h1 className={styles.formularios}>Solicitar cambio de contraseña</h1>
        <p className={styles.formularios}>
          Tu administrador debe autorizar el cambio de contraseña.
        </p>
        <label className={styles.formularios} htmlFor="correo-recuperacion">
          Correo electrónico
        </label>
        <div className={styles.contenedorFormulario}>
          <Mail className={styles.icono} size={18} aria-hidden="true" />
          <input
            className={styles.formularios}
            id="correo-recuperacion"
            type="email"
            autoComplete="username"
            placeholder="mesero@ejemplo.com"
            required
          />
        </div>
        <button className={styles.boton} type="submit">Enviar solicitud</button>
        <Link className={styles.formularios} href="/mesero/login">
          Volver al inicio de sesión
        </Link>
      </form>
    </main>
  );
}
