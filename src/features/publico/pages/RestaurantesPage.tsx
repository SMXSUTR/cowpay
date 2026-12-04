// Pantalla provisional del directorio. La búsqueda, los filtros y el catálogo todavía están pendientes.
import styles from "../styles/RestaurantesPage.module.css";

export function RestaurantesPage() {
  // El enlace «Ver todos» de RestaurantesCercanos apunta a esta vista. La lista de ejemplo sigue del lado del inicio de comensal.
  return (
    <main className={styles.page}>
      <h1>Directorio con controles visuales de búsqueda y filtros</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos: directorio con controles visuales de búsqueda y filtros</p>
    </main>
  );
}
