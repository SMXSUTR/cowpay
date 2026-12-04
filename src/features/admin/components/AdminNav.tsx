"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  ChartColumn,
  LayoutDashboard,
  LogOut,
  Package,
  ShieldCheck,
  User,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { cerrarSesionAdmin } from "../../../server/auth/admin-actions";
import styles from "../styles/AdminNav.module.css";


/* ---------- Opciones del menú (según Figma) ---------- */

const links = [
  { href: "/admin", texto: "Panel principal", Icono: LayoutDashboard },
  { href: "/admin/menu", texto: "Menu digital", Icono: UtensilsCrossed },
  { href: "/admin/inventario", texto: "Inventario", Icono: Package },
  { href: "/admin/personal", texto: "Cuentas de personal", Icono: Users },
  { href: "/admin/reportes", texto: "Reportes", Icono: ChartColumn },
  { href: "/admin/perfil", texto: "Perfil", Icono: User },
];


export function AdminNav() {
  const pathname = usePathname();
  // `useState` guarda si el menú móvil está abierto. `aria-expanded` comunica ese mismo estado.
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrarMenu = () => setMenuAbierto(false);

  // "/admin" solo está activo en el panel; las demás, también en sus subrutas
  const estaActivo = (href: string) =>
    href === "/admin" ? pathname === href : pathname.startsWith(href);

  // La navegación aplica `.activo` según `usePathname` y cierra el menú móvil cuando se elige un enlace.
  return (
    <nav aria-label="Navegación del Administrador" className={styles.nav}>
      {/* Botón hamburguesa (solo celular) */}
      <button
        type="button"
        className={styles.botonMenu}
        aria-expanded={menuAbierto}
        aria-controls="admin-menu-enlaces"
        onClick={() => setMenuAbierto((abierto) => !abierto)}
      >
        <span aria-hidden="true" className={styles.iconoMenu}>☰</span>
      </button>

      <div
        id="admin-menu-enlaces"
        className={`${styles.enlaces} ${menuAbierto ? styles.enlacesAbiertos : ""}`}
      >
        {/* Cabecera del menú en celular: logo y botón cerrar */}
        <div className={styles.logoMenu}>
          <Image
            src="/media/compartido/logo-cowpay-removebg.png"
            alt="CowPay"
            width={240}
            height={66}
            className={styles.logoMovil}
          />
          <button
            type="button"
            className={styles.botonCerrar}
            onClick={cerrarMenu}
            aria-label="Cerrar menú"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {/* Opciones */}
        {links.map(({ href, texto, Icono }) => (
          <Link
            key={href}
            href={href}
            onClick={cerrarMenu}
            className={estaActivo(href) ? styles.activo : ""}
          >
            <Icono size={18} aria-hidden="true" />
            {texto}
          </Link>
        ))}

        {/* Pasarela de pagos al pie del menú */}
        <div className={styles.pie}>
          <div className={styles.pagos}>
            <p className={styles.pagosTitulo}>PAYMENTS POWERED BY</p>
            <p className={styles.pagosNombre}>
              <ShieldCheck size={16} aria-hidden="true" />
              CowPay Gateway
            </p>
            <span className={styles.pagosEstado}>CONECTADO SECURE</span>
            {/* El pie usa la acción `cerrarSesionAdmin`, que termina la sesión en el servidor. */}
            <form action={cerrarSesionAdmin}>
              <button type="submit" className={styles.cerrarSesion}>
                <LogOut size={18} aria-hidden="true" />
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </div>
    </nav>
  );
}
