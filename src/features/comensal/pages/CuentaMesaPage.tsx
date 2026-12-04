// Pantalla provisional del consumo y el total. Por ahora solo presenta los identificadores de restaurante y mesa.
import styles from "../styles/CuentaMesaPage.module.css";

// La ruta /cuenta pasa slug y code. El componente aún no recibe productos consumidos ni importes.
type ComensalRSlugMesaCodeCuentaPageProps = {
  slug: string;
  code: string;
};

export function CuentaMesaPage({ slug, code }: ComensalRSlugMesaCodeCuentaPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Consumo y total</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: consumo y total</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
