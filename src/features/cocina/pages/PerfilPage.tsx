import styles from "../styles/PerfilPage.module.css";

// Pantalla en construcción: aquí irá perfil.
// Por ahora muestra el título y quién es el responsable.
export function PerfilPage() {
  return (
    <main className={styles.page}>
      {/* CocinaHeader enlaza a esta pantalla desde el nombre de la cuenta. */}
      <h1>Perfil</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: perfil</p>
    </main>
  );
}
