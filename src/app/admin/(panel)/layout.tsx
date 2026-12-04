import type { ReactNode } from "react";
import { AdminShell } from "../../../features/admin/components/AdminShell";
import { requerirSesionAdmin } from "../../../server/auth/admin";

export const metadata = { robots: { index: false, follow: false } };

// El grupo (panel) aplica la sesión y la estructura común solo a las pantallas privadas.
export default async function Layout({ children }: { children: ReactNode }) {
  // `requerirSesionAdmin` valida la sesión en el servidor antes de que el panel renderice los componentes.
  await requerirSesionAdmin();
  // `children` es la ruta actual. `AdminShell` la coloca debajo de la barra de identidad y junto al menú.
  return <AdminShell>{children}</AdminShell>;
}
