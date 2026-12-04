import Link from "next/link";
import { ChevronDown, LogOut } from "lucide-react";
import { CajaNav } from "./CajaNav";
import { cerrarSesionCaja } from "../../../server/auth/caja-actions";
import styles from "../styles/CajaHeader.module.css";

// Datos que el layout del panel le pasa al header.
type CajaHeaderProps = {
  nombreCajero: string;
  nombreRestaurante: string;
};

// Toma las primeras letras de las dos primeras palabras: "Julián Torres" -> "JT".
function sacarIniciales(nombre: string) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

// Barra superior del panel de caja: restaurante, menú, perfil y cerrar sesión.
export function CajaHeader({
  nombreCajero,
  nombreRestaurante,
}: CajaHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.restaurante}>
        <span className={styles.inicial} aria-hidden="true">
          {/* ?. evita intentar poner en mayúscula la primera letra si el nombre llega vacío. */}
          {nombreRestaurante[0]?.toUpperCase()}
        </span>
      </div>

      {/* Enlaces a las secciones de caja */}
      <CajaNav />

      <div className={styles.estado}>
        <span className={styles.conectado}>Conectado</span>
        {/* Enlace al perfil con las iniciales del usuario */}
        <Link href="/caja/perfil" className={styles.usuario}>
          <span className={styles.iniciales}>
            {sacarIniciales(nombreCajero)}
          </span>
          {nombreCajero}
          <ChevronDown size={14} aria-hidden="true" />
        </Link>
        {/* El formulario llama a la acción del servidor que cierra la sesión */}
        <form action={cerrarSesionCaja}>
          <button type="submit" className={styles.salir}>
            <LogOut size={16} aria-hidden="true" />
            Cerrar sesión
          </button>
        </form>
      </div>
    </header>
  );
}
