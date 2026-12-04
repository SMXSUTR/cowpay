import styles from "../styles/InicioCajaPage.module.css";

// Pantalla en construcción: aquí irá resumen de caja.
// Por ahora muestra el título y quién es el responsable.
export function InicioCajaPage() {
  return (
    <main className={styles.page}>
      {/* El layout de /caja aporta el encabezado. Aquí irá el contenido del resumen. */}
      <h1>Resumen de caja</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: resumen de caja</p>
    </main>
  );
}
