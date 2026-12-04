import styles from "../styles/MenuPage.module.css";

// La maqueta reserva el espacio para el catálogo de platos y su disponibilidad.
export function MenuPage() {
  // El `<main>` usa `.page` para el espaciado. Los controles para gestionar platos están pendientes.
  return (
    <main className={styles.page}>
      <h1>Lista</h1>
      <p>Responsable: Santiago Diaz Palma</p>
      <p>Aquí mostraremos: lista, crear/editar plato y disponibilidad de ejemplo</p>
    </main>
  );
}
