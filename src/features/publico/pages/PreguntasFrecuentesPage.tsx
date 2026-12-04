// Pantalla provisional del listado completo. La portada ya muestra un conjunto de preguntas desplegables.
import styles from "../styles/PreguntasFrecuentesPage.module.css";

export function PreguntasFrecuentesPage() {
  // Este archivo recibe el enlace de la portada. Las preguntas desplegables que ya funcionan viven en InicioPublicoPage.
  return (
    <main className={styles.page}>
      <h1>Preguntas desplegables</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos: preguntas desplegables</p>
    </main>
  );
}
