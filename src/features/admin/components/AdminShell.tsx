import type { ReactNode } from "react";
import { AdminHeader } from "./AdminHeader";
import { AdminTopbar } from "./AdminTopbar";
import styles from "../styles/AdminShell.module.css";


/* ---------- Estructura del panel: menú a la izquierda, barra y contenido a la derecha ---------- */

export function AdminShell({ children }: { children: ReactNode }) {
  // `AdminHeader` muestra la navegación y `AdminTopbar` la identidad. `children` es la página que entrega el layout.
  return (
    <div className={styles.contenedor}>
      <AdminHeader />

      <div className={styles.derecha}>
        <AdminTopbar />
        {/* `tabIndex={0}` permite enfocar con el teclado el área que tiene desplazamiento propio. */}
        <main className={styles.contenido} tabIndex={0}>{children}</main>
      </div>
    </div>
  );
}
