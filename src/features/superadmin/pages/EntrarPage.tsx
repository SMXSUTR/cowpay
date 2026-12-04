import Image from "next/image";
import { FormularioInicioSesion } from "../../../components/ui/FormularioInicioSesion";
import styles from "../styles/EntrarPage.module.css";

// El formulario compartido usa el acceso de superadmin en /api/auth/superadmin.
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
          <p className={styles.subtitulo}>Accede a la administración de CowPay.</p>

          {/* `area="superadmin"` selecciona la API y el enlace de recuperación de este perfil dentro del formulario compartido. */}
          <FormularioInicioSesion area="superadmin" ejemploCorreo="superadmin@cowpay.com" />
        </div>
      </section>
    </main>
  );
}
