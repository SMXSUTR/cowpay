import styles from "../styles/HistorialPage.module.css";

// Pantalla en construcción: aquí irá pedidos preparados.
// Por ahora muestra el título y quién es el responsable.
export function HistorialPage() {
  return (
    <main className={styles.page}>
      {/* CocinaNav abre este historial. El tablero de ejemplo no envía pedidos completados aquí. */}
      <h1>Pedidos preparados</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: pedidos preparados</p>
    </main>
  );
}
