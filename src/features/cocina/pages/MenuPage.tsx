import styles from "../styles/MenuPage.module.css";

// Pantalla en construcción: aquí irá consulta de platos.
// Por ahora muestra el título y quién es el responsable.
export function MenuPage() {
  return (
    <main className={styles.page}>
      {/* El acceso Marcar agotados del tablero lleva aquí. Todavía no se modifica el menú. */}
      <h1>Consulta de platos</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: consulta de platos</p>
    </main>
  );
}
