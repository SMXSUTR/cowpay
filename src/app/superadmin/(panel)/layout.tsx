import type { ReactNode } from "react";
import { SuperadminHeader } from "../../../features/superadmin/components/SuperadminHeader";
import { requerirSesionSuperadmin } from "../../../server/auth/superadmin";
import styles from "../../../features/superadmin/styles/SuperadminLayout.module.css";

export const metadata = { robots: { index: false, follow: false } };

type LayoutProps = { children: ReactNode };

// El grupo (panel) exige una sesión de superadmin y comparte la navegación entre las vistas privadas.
export default async function Layout({ children }: LayoutProps) {
  // La sesión de Superadmin entrega el nombre y el correo que aparecen en `SuperadminHeader`.
  const { user } = await requerirSesionSuperadmin();
  // `children` representa la página activa. `.shell` coloca su contenido junto a la navegación común.
  return (
    <div className={styles.shell}>
      <SuperadminHeader nombre={user.name} correo={user.email} />
      <div className={styles.main}>{children}</div>
    </div>
  );
}
