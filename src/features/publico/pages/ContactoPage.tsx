// Pantalla provisional de contacto. Actualmente solo muestra contenido de ejemplo.
import styles from "../styles/ContactoPage.module.css";

export function ContactoPage() {
  // NavPublico y FooterPublico se montan en el layout. Aquí solo va el contenido de contacto pendiente.
  return (
    <main className={styles.page}>
      <h1>Contacto visual</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos: contacto visual, con navegación de ejemplo</p>
    </main>
  );
}
