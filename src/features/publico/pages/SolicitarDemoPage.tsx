// Pantalla provisional para solicitar una demostración. La captura y el envío de solicitudes aún están pendientes.
import styles from "../styles/SolicitarDemoPage.module.css";

export function SolicitarDemoPage() {
  // El layout público rodea esta vista. Todavía no se capturan datos de contacto ni se envían a un servicio.
  return (
    <main className={styles.page}>
      <h1>Formulario de solicitud de demostración</h1>
      <p>Responsable: Jhean Useche</p>
      <p>Aquí mostraremos: formulario de solicitud de demostración</p>
    </main>
  );
}
