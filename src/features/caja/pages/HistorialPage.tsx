import styles from "../styles/HistorialPage.module.css";

// Pantalla en construcción: aquí irá historial del turno.
// Por ahora muestra el título y quién es el responsable.
export function HistorialPage() {
  return (
    <main className={styles.page}>
      {/* El enlace Historial de CajaNav abre esta vista. La maqueta todavía no carga movimientos. */}
      <h1>Historial del turno</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: historial del turno</p>
    </main>
  );
}
