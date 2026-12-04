// Estado vacío del historial privado. Las visitas y los recibos todavía no se consultan.
import { ReceiptText } from "lucide-react";
import styles from "../styles/InicioComensalPage.module.css";

export function HistorialPage() {
  // La ruta verifica la sesión antes de abrir la vista. El aria-labelledby vincula la tarjeta a su encabezado «Visitas y recibos».
  return (
    <main className={styles.page}>
      <header className={styles.titulo}><h1>Historial</h1></header>
      <section className={styles.tarjeta} aria-labelledby="titulo-historial">
        <ReceiptText className={styles.icono} size={22} aria-hidden="true" />
        <h2 id="titulo-historial">Visitas y recibos</h2>
        <p>Los recibos de tus visitas aparecerán aquí.</p>
      </section>
    </main>
  );
}
