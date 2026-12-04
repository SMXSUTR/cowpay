import styles from "../styles/ReportesPage.module.css";

// La maqueta reserva el resumen visual. El cálculo de reportes queda pendiente.
export function ReportesPage() {
  // La pantalla solo monta el texto provisional y aplica el espaciado de `ReportesPage.module.css`.
  return (
    <main className={styles.page}>
      <h1>Resumen visual con datos de ejemplo</h1>
      <p>Responsable: Santiago Diaz Palma</p>
      <p>Aquí mostraremos: resumen visual con datos de ejemplo</p>
    </main>
  );
}
