import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { EstadoRestaurante } from "../../../generated/prisma/enums";
import { AdministradoresRestaurante, type AdministradoresRestauranteProps } from "../components/AdministradoresRestaurante";
import { FormularioRestaurante } from "../components/FormularioRestaurante";
import estilos from "../styles/RestauranteDetallePage.module.css";
import styles from "../styles/RestaurantesPage.module.css";

type RestauranteDetallePageProps = {
  restaurante: { nombre: string; nit: string; estado: EstadoRestaurante };
  administradores: AdministradoresRestauranteProps;
  guardarCambios: (datos: FormData) => Promise<void>;
  cambiarEstado: (datos: FormData) => Promise<void>;
  faltanCampos: boolean;
  resultadoRestaurante?: string;
};

const confirmacionesRestaurante = new Map([
  ["creado", "Restaurante creado."],
  ["guardado", "Datos del restaurante guardados."],
  ["inactivado", "Restaurante marcado como inactivo."],
  ["reactivado", "Restaurante reactivado."],
]);

// La ficha recibe los datos de Prisma y las acciones que la ruta vincula al restaurante.
export function RestauranteDetallePage({
  restaurante,
  administradores,
  guardarCambios,
  cambiarEstado,
  faltanCampos,
  resultadoRestaurante,
}: RestauranteDetallePageProps) {
  // El estado determina la insignia y el formulario que se ofrece. La baja pide confirmación y la reactivación se envía directamente.
  const activo = restaurante.estado === "ACTIVO";
  const confirmacionRestaurante = confirmacionesRestaurante.get(resultadoRestaurante ?? "");

  return (
    <main className={styles.page}>
      <Link href="/superadmin/restaurantes" className={styles.volver}>
        <ArrowLeft size={17} aria-hidden="true" /> Restaurantes
      </Link>
      <header className={styles.encabezado}>
        <h1>{restaurante.nombre}</h1>
        <span className={activo ? styles.activo : styles.inactivo}>{activo ? "Activo" : "Inactivo"}</span>
      </header>
      {confirmacionRestaurante && <p role="status" className={styles.confirmacion}>{confirmacionRestaurante}</p>}

      <div className={estilos.datos}>
        <FormularioRestaurante
          restaurante={restaurante}
          guardar={guardarCambios}
          faltanCampos={faltanCampos}
        />

        <section className={`${styles.tarjeta} ${styles.panel} ${estilos.estado}`} aria-labelledby="estado-restaurante">
          <h2 id="estado-restaurante">Estado del restaurante</h2>
          {activo ? (
            <details>
              <summary className={estilos.resumenAccion}>Dar de baja el restaurante</summary>
              <p>El restaurante aparecerá como inactivo en el listado.</p>
              <form action={cambiarEstado}>
                <button className={styles.secundario} name="estado" value="INACTIVO">Confirmar baja</button>
              </form>
            </details>
          ) : (
            <form action={cambiarEstado}>
              <button className={styles.secundario} name="estado" value="ACTIVO">Reactivar restaurante</button>
            </form>
          )}
        </section>
      </div>

      {/* Se expanden las props de administradores, que incluyen cuentas, resultados y sus propias acciones de servidor. */}
      <AdministradoresRestaurante {...administradores} />
    </main>
  );
}
