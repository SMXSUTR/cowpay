// Estado vacío de los favoritos de la cuenta privada. El guardado y la consulta de restaurantes siguen pendientes.
import { Heart } from "lucide-react";
import styles from "../styles/InicioComensalPage.module.css";

export function FavoritosPage() {
  // La ruta se encarga de la sesión. La tarjeta comparte los estilos del área privada y el encabezado asociado al lector de pantalla.
  return (
    <main className={styles.page}>
      <header className={styles.titulo}><h1>Favoritos</h1></header>
      <section className={styles.tarjeta} aria-labelledby="titulo-favoritos">
        <Heart className={styles.icono} size={22} aria-hidden="true" />
        <h2 id="titulo-favoritos">Restaurantes guardados</h2>
        <p>Cuando guardes un restaurante, aparecerá aquí.</p>
      </section>
    </main>
  );
}
