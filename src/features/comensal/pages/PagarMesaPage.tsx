// Pantalla provisional de métodos de pago para la demostración. Todavía no se conecta a un proveedor de pagos.
import styles from "../styles/PagarMesaPage.module.css";

// La ruta /pagar pasa slug y code; no hay importe, datos bancarios ni estado de cobranza en las props.
type ComensalRSlugMesaCodePagarPageProps = {
  slug: string;
  code: string;
};

export function PagarMesaPage({ slug, code }: ComensalRSlugMesaCodePagarPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Selección de método</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: selección de método, simulada</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
