// Pantalla provisional de reseña de demostración después del consumo. Solo muestra el restaurante y la mesa.
import styles from "../styles/ResenaMesaPage.module.css";

// La ruta /resena identifica el restaurante y la mesa. No envía datos de una reseña ni comprueba que hubo consumo.
type ComensalRSlugMesaCodeResenaPageProps = {
  slug: string;
  code: string;
};

export function ResenaMesaPage({ slug, code }: ComensalRSlugMesaCodeResenaPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Reseña posterior al consumo</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: reseña posterior al consumo, simulada</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
