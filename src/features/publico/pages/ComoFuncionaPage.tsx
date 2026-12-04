// Pantalla provisional de la explicación completa. La portada ya presenta los tres pasos del recorrido.
import styles from "../styles/ComoFuncionaPage.module.css";

export function ComoFuncionaPage() {
  // La ruta /como-funciona llama a esta vista. No recibe datos porque la explicación todavía es un texto fijo.
  return (
    <main className={styles.page}>
      <h1>Explicación del flujo</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos: explicación del flujo</p>
    </main>
  );
}
