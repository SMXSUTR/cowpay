import styles from "../styles/PedidoMesaPage.module.css";

type MeseroMeseroMesasIdPedidoPageProps = {
  id: string;
};

// Vista de muestra del registro de pedidos. El identificador viene de la ruta de la mesa.
export function PedidoMesaPage({ id }: MeseroMeseroMesasIdPedidoPageProps) {
  return (
    <main className={styles.page}>
      {/* id viene de /mesero/mesas/[id]/pedido. La maqueta aún no se comunica con cocina. */}
      <h1>Registrar pedido de esa mesa</h1>
      <p>Responsable: Samuel Correa</p>
      <p>Aquí mostraremos: registrar pedido de esa mesa</p>
      <p>Identificador: {id}</p>
    </main>
  );
}
