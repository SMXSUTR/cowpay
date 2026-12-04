import styles from "../styles/PerfilPage.module.css";

// La vista provisional indica dónde se mostrará el perfil del negocio.
export function PerfilPage() {
  // La ruta monta este contenido sin pasar datos de la cuenta. Los textos son fijos por ahora.
  return (
    <main className={styles.page}>
      <h1>Perfil del negocio</h1>
      <p>Responsable: Santiago Diaz Palma</p>
      <p>Aquí mostraremos: perfil del negocio</p>
    </main>
  );
}
