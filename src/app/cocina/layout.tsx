import type { ReactNode } from "react";

// Las páginas de cocina son privadas: se le pide a Google que no las muestre.
// La regla del buscador aplica a todo el segmento. La sesión se valida en (panel)/layout.tsx.
export const metadata = { robots: { index: false, follow: false } };

type LayoutProps = { children: ReactNode };

// Layout de todo /cocina: solo pasa el contenido. Cada grupo de rutas pone su diseño.
export default function Layout({ children }: LayoutProps) {
  return <>{children}</>;
}
