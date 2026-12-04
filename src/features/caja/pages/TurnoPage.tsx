import styles from "../styles/TurnoPage.module.css";

// Pantalla en construcción: aquí irá turno y cierre simulado.
// Por ahora muestra el título y quién es el responsable.
export function TurnoPage() {
  return (
    <main className={styles.page}>
      {/* CajaNav abre esta vista. Los movimientos y el arqueo aún no están conectados. */}
      <h1>Turno y cierre simulado</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: turno y cierre simulado</p>
    </main>
  );
}
