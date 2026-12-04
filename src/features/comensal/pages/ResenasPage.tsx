// Estado vacío de las reseñas de la cuenta. La pantalla todavía no carga reseñas de visitas.
import { MessageSquareText } from "lucide-react";
import styles from "../styles/InicioComensalPage.module.css";

export function ResenasPage() {
  // La vista usa la tarjeta compartida de la cuenta; la ruta ya verificó la sesión antes de montarla.
  return (
    <main className={styles.page}>
      <header className={styles.titulo}><h1>Mis reseñas</h1></header>
      <section className={styles.tarjeta} aria-labelledby="titulo-resenas">
        <MessageSquareText className={styles.icono} size={22} aria-hidden="true" />
        <h2 id="titulo-resenas">Reseñas de tus visitas</h2>
        <p>Las reseñas que escribas sobre tus visitas aparecerán aquí.</p>
      </section>
    </main>
  );
}
