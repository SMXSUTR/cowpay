// Pantalla provisional del carrito. Muestra el restaurante y la mesa de la URL antes de incorporar los platos y el envío.
import styles from "../styles/CarritoMesaPage.module.css";

// CarritoMesaPage recibe slug y code de /mesa/[code]/carrito. Todavía no recibe artículos ni envía un pedido.
type ComensalRSlugMesaCodeCarritoPageProps = {
  slug: string;
  code: string;
};

export function CarritoMesaPage({ slug, code }: ComensalRSlugMesaCodeCarritoPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Mi pedido antes de enviar</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: mi pedido antes de enviar</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
