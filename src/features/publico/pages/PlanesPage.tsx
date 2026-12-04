// Pantalla provisional de planes. La comparación estática vive por ahora en la portada.
import styles from "../styles/PlanesPage.module.css";

export function PlanesPage() {
  // La ruta /planes abre esta vista mediante el layout público. La comparación completa se escribe hoy en InicioPublicoPage.
  return (
    <main className={styles.page}>
      <h1>Planes informativos</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos: planes informativos</p>
    </main>
  );
}
