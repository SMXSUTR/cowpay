// Presentación visual reutilizada por las pantallas de acceso. Describe el recorrido previsto en la mesa.
import { QrCode, ShieldCheck, Split } from "lucide-react";
import Image from "next/image";
import styles from "../styles/EntrarPage.module.css";

export function PresentacionAcceso() {
  // El aside es contenido complementario al formulario. Las pantallas de acceso importan este mismo bloque con el logo y el resumen del producto.
  return (
    <aside className={styles.presentacion}>
      <Image
        src="/media/compartido/logo-cowpay-removebg.png"
        alt="CowPay"
        width={953}
        height={262}
        loading="eager"
        className={styles.logo}
      />
      <div className={styles.descripcion}>
        <h2>Pide, divide la cuenta y paga desde tu mesa.</h2>
        <p>CowPay conecta a los comensales con el restaurante.</p>
        <ul className={styles.beneficios}>
          <li>
            <span className={styles.iconoBeneficio}><QrCode size={20} aria-hidden="true" /></span>
            <div>
              <h3>Pide desde tu mesa</h3>
              <p>Escanea el QR para ver el menú del restaurante.</p>
            </div>
          </li>
          <li>
            <span className={styles.iconoBeneficio}><Split size={20} aria-hidden="true" /></span>
            <div>
              <h3>Divide la cuenta sin pelear</h3>
              <p>Cada quien puede pagar lo que consumió.</p>
            </div>
          </li>
          <li>
            <span className={styles.iconoBeneficio}><ShieldCheck size={20} aria-hidden="true" /></span>
            <div>
              <h3>Tu reseña es anónima</h3>
              <p>Comparte tu experiencia después de tu visita.</p>
            </div>
          </li>
        </ul>
      </div>
    </aside>
  );
}
