import Image from "next/image";
import styles from "../styles/AdminTopbar.module.css";
import { Bell } from "lucide-react";
import { obtenerIdentidadAdmin } from "../../../server/auth/admin";

/* ---------- Barra superior: restaurante, notificaciones y usuario ---------- */

export async function AdminTopbar() {
  // Los nombres salen de la sesión y del restaurante asociado. Las imágenes son de ejemplo.
  const { nombreAdministrador, nombreRestaurante } = await obtenerIdentidadAdmin();

  // El layout incluye esta barra en cada página privada. El componente obtiene los datos en el servidor.
  return (
    <div className={styles.barra}>
      {/* Izquierda: restaurante */}
      <div className={styles.restaurante}>
        <Image
          src="/media/admin/arepique.jpeg"
          alt=""
          width={44}
          height={44}
          className={styles.foto}
        />
        <div>
          <p className={styles.nombre}>{nombreRestaurante}</p>
          <p className={styles.detalle}>Restaurante</p>
        </div>
      </div>

      {/* La campana es un control visual. Todavía no abre una lista de notificaciones. */}
      {/* Derecha: campana y usuario */}
      <div className={styles.usuario}>
      <button type="button" className={styles.campana} aria-label="Notificaciones">
        <Bell size={20} aria-hidden="true" />
      </button>
      <Image
        src="/media/admin/carlos.jpeg"
        alt=""
        width={36}
        height={36}
        className={styles.foto}
      />
        <div>
          <p className={styles.nombre}>{nombreAdministrador}</p>
          <p className={styles.detalle}>Administrador</p>
        </div>
      </div>
    </div>
  );
}
