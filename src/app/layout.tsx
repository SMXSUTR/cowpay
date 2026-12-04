import type { ReactNode } from "react";
import "./globals.css";

// Next.js convierte metadata.icons en el ícono de la pestaña.
export const metadata = {
  icons: { icon: "/media/compartido/logo-cowpay-removebg.png" },
};

// Todos los grupos de rutas comparten el idioma y los estilos de esta página raíz.
export default function RootLayout({ children }: { children: ReactNode }) {
  // children es la página o el layout de la ruta que abrió el usuario.
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
