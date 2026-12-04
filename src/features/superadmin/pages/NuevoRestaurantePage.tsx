import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { FormularioRestaurante } from "../components/FormularioRestaurante";
import styles from "../styles/RestaurantesPage.module.css";

type NuevoRestaurantePageProps = {
  crearRestaurante: (datos: FormData) => Promise<void>;
  faltanCampos: boolean;
};

// El formulario compartido usa la acción de alta que le entrega la ruta de restaurantes.
export function NuevoRestaurantePage({
  crearRestaurante,
  faltanCampos,
}: NuevoRestaurantePageProps) {
  return (
    <main className={styles.page}>
      <Link href="/superadmin/restaurantes" className={styles.volver}>
        <ArrowLeft size={17} aria-hidden="true" /> Restaurantes
      </Link>
      <header className={styles.encabezado}>
        <h1>Agregar restaurante</h1>
      </header>

      {/* Al omitir la prop `restaurante`, el formulario abre campos vacíos y muestra la acción de crear. */}
      <FormularioRestaurante guardar={crearRestaurante} faltanCampos={faltanCampos} />
    </main>
  );
}
