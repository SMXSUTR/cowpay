// Tarjeta reutilizable de un paso del recorrido. La portada aporta el número, el título y la explicación.
import styles from "./styles/PasosParaUsarCowpay.module.css";


// La portada pasa estos tres datos al repetir la tarjeta; así puede cambiar el texto de cada paso sin copiar el HTML.
type TarjetasProps = {
  titulo: string;
  texto: string;
  numero: number;
  
};

export default function PasosParaUsarCowpay({ numero, titulo, texto }: TarjetasProps) {
  return (
    <div className={styles.paso}>
      {/* La clase paso viene de PasosParaUsarCowpay.module.css. La cuadrícula que junta las tres tarjetas está en InicioPublicoPage. */}
      <div className={styles.pasoTitulo}>
        <span className={styles.numero}>{numero}</span>
        <h3>{titulo}</h3>
      </div>
      <p>{texto}</p>
    </div>
  );
}

