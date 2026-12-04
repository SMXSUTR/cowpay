import styles from "../styles/InventarioPage.module.css";

// La página reserva el espacio para listar y editar ingredientes.
export function InventarioPage() {
  // El CSS Module aporta el espaciado de la maqueta. Aún no se cargan ingredientes ni se envían cambios.
  return (
    <main className={styles.page}>
      <h1>Lista y formulario de ingredientes</h1>
      <p>Responsable: Santiago Diaz Palma</p>
      <p>Aquí mostraremos: lista y formulario de ingredientes</p>
    </main>
  );
}
