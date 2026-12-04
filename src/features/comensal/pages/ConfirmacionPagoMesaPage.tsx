// Pantalla provisional del resultado de pago de demostración. El restaurante y la mesa vienen de la URL.
import styles from "../styles/ConfirmacionPagoMesaPage.module.css";

// La ruta de confirmación pasa solo el slug y el código de mesa; la vista no recibe un estado de transacción.
type ComensalRSlugMesaCodeConfirmacionPageProps = {
  slug: string;
  code: string;
};

export function ConfirmacionPagoMesaPage({ slug, code }: ComensalRSlugMesaCodeConfirmacionPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Resultado de pago de demostración</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: resultado de pago de demostración</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
