import Link from "next/link";
import { ChevronDown, LogOut } from "lucide-react";
import { CocinaNav } from "./CocinaNav";
import { turnoEjemplo } from "../datosEjemplo";
import { cerrarSesionCocina } from "../../../server/auth/cocina-actions";
import styles from "../styles/CocinaHeader.module.css";

// Datos que el layout del panel le pasa al header.
type CocinaHeaderProps = {
  nombreCocina: string;
  nombreRestaurante: string;
};

// Toma las primeras letras de las dos primeras palabras: "Camila Mora" -> "CM".
function sacarIniciales(nombre: string) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

// Barra superior del panel de cocina: restaurante, menú, perfil y cerrar sesión.
export function CocinaHeader({
  nombreCocina,
  nombreRestaurante,
}: CocinaHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.restaurante}>
        <span className={styles.inicial} aria-hidden="true">
          {/* ?. evita intentar poner en mayúscula la primera letra si el nombre llega vacío. */}
          {nombreRestaurante[0]?.toUpperCase()}
        </span>
        <div>
          <p className={styles.nombre}>{nombreRestaurante}</p>
        </div>
      </div>

      {/* Enlaces a las secciones de cocina */}
      <CocinaNav />

      <div className={styles.estado}>
        <span className={styles.conectado}>Conectado</span>
        {/* El horario y turno son de ejemplo. La cuenta y el restaurante vienen de la sesión. */}
        <div className={styles.hora}>
          <p>{turnoEjemplo.hora}</p>
          <p>{turnoEjemplo.nombre}</p>
        </div>
        {/* Enlace al perfil con las iniciales del usuario */}
        <Link href="/cocina/perfil" className={styles.usuario}>
          <span className={styles.iniciales}>
            {sacarIniciales(nombreCocina)}
          </span>
          {nombreCocina}
          <ChevronDown size={14} aria-hidden="true" />
        </Link>
        {/* El formulario llama a la acción del servidor que cierra la sesión */}
        <form action={cerrarSesionCocina}>
          <button type="submit" className={styles.salir}>
            <LogOut size={16} aria-hidden="true" />
            Cerrar sesión
          </button>
        </form>
      </div>
    </header>
  );
}
