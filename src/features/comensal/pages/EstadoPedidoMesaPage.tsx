// Pantalla provisional de seguimiento. Muestra los identificadores de la mesa mientras queda pendiente consultar un pedido.
import styles from "../styles/EstadoPedidoMesaPage.module.css";

// Los valores de la ruta identifican la mesa, aunque la vista todavía no tiene un pedido ni sus estados.
type ComensalRSlugMesaCodePedidoPageProps = {
  slug: string;
  code: string;
};

export function EstadoPedidoMesaPage({ slug, code }: ComensalRSlugMesaCodePedidoPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Pedido enviado y estado</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: pedido enviado y estado</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
