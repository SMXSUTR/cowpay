import styles from "../styles/PerfilPage.module.css";

// Pantalla en construcción: aquí irá perfil.
// Por ahora muestra el título y quién es el responsable.
export function PerfilPage() {
  return (
    <main className={styles.page}>
      {/* El acceso de usuario en CajaHeader lleva a esta vista. Aquí aún no se cargan datos del perfil. */}
      <h1>Perfil</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: perfil</p>
    </main>
  );
}
