// Pantalla provisional de bienvenida al escanear el QR. Muestra slug y código; la sesión de mesa sigue pendiente.
import styles from "../styles/EntradaMesaPage.module.css";

// slug es el identificador legible del restaurante y code el de la mesa. El QR llevaría ambos en la dirección que abre.
type ComensalRSlugMesaCodePageProps = {
  slug: string;
  code: string;
};

export function EntradaMesaPage({ slug, code }: ComensalRSlugMesaCodePageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>Bienvenida y entrada a sesión de mesa</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: bienvenida y entrada a sesión de mesa</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
