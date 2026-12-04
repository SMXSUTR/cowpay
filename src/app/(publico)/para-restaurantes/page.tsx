// Pantalla provisional para la presentación a restaurantes. La portada ya incluye una sección informativa equivalente.
import styles from "../../../features/publico/styles/ParaRestaurantesPage.module.css";

export default function Page() {
  // La vista provisional vive en la propia ruta y usa su módulo CSS para el espaciado.
  return (
    <main className={styles.page}>
      <h1>Presentación para negocios</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos: presentación para negocios</p>
    </main>
  );
}
