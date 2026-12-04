"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../styles/CocinaNav.module.css";

// Secciones del panel de cocina.
const enlaces = [
  { href: "/cocina", texto: "Pedidos" },
  { href: "/cocina/historial", texto: "Historial" },
  { href: "/cocina/menu", texto: "Menú" },
  { href: "/cocina/turno", texto: "Turno" },
];

// Menú del header. Resalta el enlace de la página en la que está el usuario.
export function CocinaNav() {
  // usePathname devuelve la ruta sin lo que aparezca después de ?. Esa parte no cambia el enlace resaltado.
  const rutaActual = usePathname();

  return (
    <nav className={styles.nav} aria-label="Navegación de cocina">
      {enlaces.map((enlace) => {
        // El enlace está activo si su ruta es la de la página actual.
        const activo = rutaActual === enlace.href;
        return (
          <Link
            key={enlace.href}
            href={enlace.href}
            className={activo ? styles.activo : styles.enlace}
            aria-current={activo ? "page" : undefined}
          >
            {enlace.texto}
          </Link>
        );
      })}
    </nav>
  );
}
