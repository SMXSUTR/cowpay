// Vista provisional del recibo, protegida por la ruta. Solo muestra el identificador recibido.
import styles from "../styles/ReciboDetallePage.module.css";

// id es el segmento [id] de la ruta privada /comensal/recibos/[id]. La vista todavía no busca ni valida un recibo por ese valor.
type ComensalComensalRecibosIdPageProps = {
  id: string;
};

export function ReciboDetallePage({ id }: ComensalComensalRecibosIdPageProps) {
  // La ruta comprueba la sesión antes de llamar a este componente, que se encarga de dibujar los datos recibidos.
  return (
    <main className={styles.page}>
      <h1>Recibo visual de una visita</h1>
      <p>Responsable: Oscar Rojas</p>
      <p>Aquí mostraremos: recibo visual de una visita</p>
      <p>Identificador: {id}</p>
    </main>
  );
}
