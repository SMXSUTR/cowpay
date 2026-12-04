import { ChevronRight, Plus, Search, Store } from "lucide-react";
import Link from "next/link";
import type { EstadoRestaurante } from "../../../generated/prisma/enums";
import styles from "../styles/RestaurantesPage.module.css";

type RestaurantesPageProps = {
  restaurantes: { id: string; nombre: string; nit: string; estado: EstadoRestaurante }[];
  busqueda: string;
  estado?: EstadoRestaurante;
};

const ruta = "/superadmin/restaurantes";

// El formulario GET vuelve a la ruta con los filtros. Allí se consulta Prisma y se pasan los resultados a esta vista.
export function RestaurantesPage({ restaurantes, busqueda, estado }: RestaurantesPageProps) {
  const hayFiltros = Boolean(busqueda || estado);

  return (
    <main className={styles.page}>
      <header className={styles.encabezado}>
        <div>
          <h1>Restaurantes</h1>
          <p>Consulta y administra los restaurantes registrados en CowPay.</p>
        </div>
        <Link href={ruta + "/nuevo"} className={styles.primario}>
          <Plus size={18} aria-hidden="true" /> Agregar restaurante
        </Link>
      </header>

      {/* Los nombres `q` y `estado` coinciden con `searchParams` en la ruta que consulta Prisma. */}
      <form action={ruta} method="get" role="search" aria-label="Filtrar restaurantes"
        className={`${styles.tarjeta} ${styles.filtros}`}>
        <label className={styles.campo}>
          Buscar restaurante
          <span className={styles.buscador}>
            <Search size={17} aria-hidden="true" />
            <input type="search" name="q" maxLength={120} defaultValue={busqueda} placeholder="Nombre o NIT" />
          </span>
        </label>
        <label className={styles.campo}>
          Estado
          <select name="estado" defaultValue={estado ?? ""}>
            <option value="">Todos los estados</option>
            <option value="ACTIVO">Activo</option>
            <option value="INACTIVO">Inactivo</option>
          </select>
        </label>
        <div className={styles.accionesFiltro}>
          <button className={styles.secundario} type="submit">Filtrar</button>
          {hayFiltros && <Link className={styles.enlace} href={ruta}>Limpiar filtros</Link>}
        </div>
      </form>

      <section className={styles.tarjeta} aria-label="Resultados">
        <div className={styles.resumen}>
          {restaurantes.length} {restaurantes.length === 1 ? "restaurante" : "restaurantes"}
        </div>
        {/* La vista distingue un catálogo vacío de una búsqueda sin coincidencias. */}
        {restaurantes.length === 0 ? (
          <div className={styles.vacio}>
            <Store size={30} aria-hidden="true" />
            <p>{hayFiltros ? "No hay restaurantes que coincidan con los filtros." : "Todavía no hay restaurantes registrados."}</p>
          </div>
        ) : (
          <div className={styles.tablaDesplazable}>
            <table className={styles.tabla}>
              <thead>
                <tr>
                  <th scope="col">Nombre comercial</th>
                  <th scope="col">NIT</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {restaurantes.map((restaurante) => (
                  <tr key={restaurante.id}>
                    <th scope="row">
                      <Link className={styles.enlaceFila} href={ruta + "/" + restaurante.id}>
                        <ChevronRight size={15} aria-hidden="true" /> {restaurante.nombre}
                      </Link>
                    </th>
                    <td>{restaurante.nit}</td>
                    <td>
                      <span className={restaurante.estado === "ACTIVO" ? styles.activo : styles.inactivo}>
                        {restaurante.estado === "ACTIVO" ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
