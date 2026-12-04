import styles from "../styles/CuentasPage.module.css";

// Pantalla en construcción: aquí irá cuentas abiertas.
// Por ahora muestra el título y quién es el responsable.
export function CuentasPage() {
  return (
    <main className={styles.page}>
      {/* El flujo de demostración llega aquí desde AbrirCajaPage, sin un turno guardado. */}
      <h1>Cuentas abiertas</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: cuentas abiertas</p>
    </main>
  );
}
