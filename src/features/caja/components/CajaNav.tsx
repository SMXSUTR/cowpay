"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../styles/CajaNav.module.css";

// Secciones del panel de caja.
const enlaces = [
  { href: "/caja/abrir", texto: "Abrir caja" },
  { href: "/caja/cuentas", texto: "Cuentas" },
  { href: "/caja/historial", texto: "Historial" },
  { href: "/caja/turno", texto: "Turno" },
];

// Menú del header. Resalta el enlace de la página en la que está el usuario.
export function CajaNav() {
  // usePathname devuelve la ruta sin lo que aparezca después de ?. Esa parte no cambia el enlace resaltado.
  const rutaActual = usePathname();

  return (
    <nav className={styles.nav} aria-label="Navegación de caja">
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
