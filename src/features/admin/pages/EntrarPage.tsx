import Image from "next/image";
import { FormularioInicioSesion } from "../../../components/ui/FormularioInicioSesion";
import styles from "../styles/EntrarPage.module.css";

// El formulario compartido usa el acceso de administrador en /api/auth/admin.
export function EntrarPage() {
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
          <h1 className={styles.titulo}>Iniciar sesión</h1>
          <p className={styles.subtitulo}>Accede al panel de tu restaurante.</p>

          {/* `area` selecciona el cliente de autenticación y los enlaces de Admin. `ejemploCorreo` es solo el texto de ejemplo. */}
          <FormularioInicioSesion area="admin" ejemploCorreo="admin@ejemplo.com" />
        </div>
      </section>
    </main>
  );
}
