import styles from "../styles/PedidosPage.module.css";

// Pantalla en construcción para consultar el estado y los avisos de los pedidos de cocina.
export function PedidosPage() {
  return (
    <main className={styles.page}>
      {/* MeseroNav abre esta vista. Aún no llegan actualizaciones del tablero de cocina. */}
      <h1>Estado y avisos de pedidos</h1>
      <p>Responsable: Samuel Correa</p>
      <p>Aquí mostraremos: estado y avisos de pedidos</p>
    </main>
  );
}
