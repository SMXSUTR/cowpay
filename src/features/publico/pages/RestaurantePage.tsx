// Ficha pública provisional. Muestra el slug de la URL mientras queda pendiente consultar la información del restaurante.
import styles from "../styles/RestaurantePage.module.css";

// slug es el nombre corto que identifica al restaurante en /r/[slug]. La ruta lo lee y lo entrega a este componente.
type PublicoRSlugPageProps = {
  slug: string;
};

export function RestaurantePage({ slug }: PublicoRSlugPageProps) {
  // La vista imprime el valor de slug como referencia para probar la dirección; todavía no carga nombre, fotos ni horarios.
  return (
    <main className={styles.page}>
      <h1>Ficha pública de restaurante</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos la información pública del restaurante</p>
      <p>Restaurante: {slug}</p>
    </main>
  );
}
