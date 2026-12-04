// Pantalla provisional del menú de mesa. Muestra la URL de origen mediante el slug y el código; el catálogo por categorías sigue pendiente.
import styles from "../styles/MenuMesaPage.module.css";

// La ruta /menu pasa slug y code, los segmentos del restaurante y la mesa. El componente aún no carga categorías.
type ComensalRSlugMesaCodeMenuPageProps = {
  slug: string;
  code: string;
};

export function MenuMesaPage({ slug, code }: ComensalRSlugMesaCodeMenuPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Menú por categorías</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: menú por categorías</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
