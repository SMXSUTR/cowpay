"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  CreditCard,
  FileClock,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  ScrollText,
  UserRound,
  UsersRound,
} from "lucide-react";
import styles from "../styles/SuperadminNav.module.css";

type SuperadminNavProps = {
  nombre: string;
  correo: string;
  cerrarSesion: () => Promise<void>;
};

const enlaces = [
  { href: "/superadmin", label: "Tablero general", icon: LayoutDashboard },
  { href: "/superadmin/solicitudes", label: "Solicitudes", icon: FileClock },
  { href: "/superadmin/restaurantes", label: "Restaurantes", icon: Building2 },
  { href: "/superadmin/planes", label: "Planes", icon: BarChart3 },
  { href: "/superadmin/pagos", label: "Pagos", icon: CreditCard },
  { href: "/superadmin/resenas", label: "Reseñas", icon: MessageSquareText },
  { href: "/superadmin/equipo", label: "Equipo", icon: UsersRound },
  { href: "/superadmin/auditoria", label: "Auditoría", icon: ScrollText },
];

export function SuperadminNav({ nombre, correo, cerrarSesion }: SuperadminNavProps) {
  const pathname = usePathname();
  // Se toman hasta dos palabras para el avatar. `Array.from` permite obtener el primer carácter incluso si ocupa más de una unidad UTF-16.
  const iniciales = nombre.trim().split(/\s+/).slice(0, 2)
    .map((palabra) => Array.from(palabra)[0]).join("").toLocaleUpperCase("es-CO");

  return (
    <nav className={styles.nav} aria-label="Navegación de Superadmin de CowPay">
      <div className={styles.links}>
        {enlaces.map(({ href, label, icon: Icon }) => {
          // La opción sigue activa en sus subrutas. El tablero general requiere una coincidencia exacta.
          const activo =
            href === "/superadmin"
              ? pathname === href
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              className={`${styles.link} ${activo ? styles.active : ""}`}
              aria-current={activo ? "page" : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>

      <div className={styles.footer}>
        <div className={styles.user}>
          <span className={styles.avatar} aria-hidden="true">
            {iniciales || <UserRound size={18} fill="currentColor" strokeWidth={1.5} />}
          </span>
          <span className={styles.userText}>
            <strong>{nombre}</strong>
            <small title={correo}>{correo}</small>
            <small>Superadmin</small>
          </span>
        </div>

        {/* Aunque el menú se ejecuta en el navegador, este formulario invoca la acción de servidor que recibió de `SuperadminHeader`. */}
        <form action={cerrarSesion}>
          <button type="submit" className={styles.logout}>
            <LogOut size={16} aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </form>
      </div>
    </nav>
  );
}
