import styles from "../styles/HistorialPage.module.css";

// Pantalla en construcción. Aquí se consultará el historial de servicio.
export function HistorialPage() {
  return (
    <main className={styles.page}>
      {/* MeseroNav abre esta vista. Todavía no hay una consulta al historial. */}
      <h1>Historial de servicio</h1>
      <p>Responsable: Samuel Correa</p>
      <p>Aquí mostraremos: historial de servicio</p>
    </main>
  );
}
