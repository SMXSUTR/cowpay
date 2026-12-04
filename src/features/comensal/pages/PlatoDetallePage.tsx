// Ficha provisional de un plato. Muestra su identificador junto al restaurante y la mesa, todos recibidos de la URL.
import styles from "../styles/PlatoDetallePage.module.css";

// Además de slug y code, la ruta pasa id desde /platos/[id]. El texto muestra ese identificador mientras se prepara la ficha.
type ComensalRSlugMesaCodePlatosIdPageProps = {
  slug: string;
  code: string;
  id: string;
};

export function PlatoDetallePage({ slug, code, id }: ComensalRSlugMesaCodePlatosIdPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Detalle</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: detalle, cantidad y observaciones</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
      <p>Identificador: {id}</p>
    </main>
  );
}
