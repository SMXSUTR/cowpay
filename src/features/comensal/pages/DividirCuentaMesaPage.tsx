// Pantalla provisional del reparto de la cuenta. Recibe la mesa de la URL y todavía no calcula importes.
import styles from "../styles/DividirCuentaMesaPage.module.css";

// La ruta /dividir identifica la mesa con slug y code. La vista aún no conserva montos ni participantes.
type ComensalRSlugMesaCodeDividirPageProps = {
  slug: string;
  code: string;
};

export function DividirCuentaMesaPage({ slug, code }: ComensalRSlugMesaCodeDividirPageProps) {
  // Las props son textos de la URL. Mostrarlas permite reconocer la ruta de ejemplo que se está probando.
  return (
    <main className={styles.page}>
      <h1>División de cuenta</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: división de cuenta</p>
      <p>Restaurante: {slug}</p>
      <p>Código de mesa: {code}</p>
    </main>
  );
}
