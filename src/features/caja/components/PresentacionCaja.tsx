import { Calculator, CreditCard, ReceiptText } from "lucide-react";
import Image from "next/image";
import styles from "../styles/EntrarPage.module.css";

// Panel izquierdo con la foto del login de caja.
export function PresentacionCaja() {
  // EntrarPage coloca esta sección junto al formulario. Ambos comparten el mismo módulo de estilos.
  return (
    <section className={styles.presentacion}>
      {/* Logo en versión clara para que se vea sobre la foto */}
      <Image
        src="/media/caja/logo.png"
        alt="Cowpay"
        width={953}
        height={262}
        loading="eager"
        className={styles.logo}
      />

      <div className={styles.mensaje}>
        {/* Título con la segunda línea resaltada en el color del área */}
        <h1>
          Cobra cada mesa
          <br />
          <span className={styles.acento}>sin enredos.</span>
        </h1>
        <p>CowPay conecta la caja con las mesas y los meseros.</p>
        {/* Lo que puede hacer caja con CowPay */}
        <ul className={styles.beneficios}>
          <li>
            <span className={styles.iconoBeneficio}>
              <ReceiptText size={20} aria-hidden="true" />
            </span>
            <div>
              <h3>Ves las cuentas abiertas</h3>
              <p>Todas las mesas con cuenta pendiente en un solo lugar.</p>
            </div>
          </li>
          <li>
            <span className={styles.iconoBeneficio}>
              <CreditCard size={20} aria-hidden="true" />
            </span>
            <div>
              <h3>Registras cada pago</h3>
              <p>Efectivo, datáfono o app, sin hacer cuentas a mano.</p>
            </div>
          </li>
          <li>
            <span className={styles.iconoBeneficio}>
              <Calculator size={20} aria-hidden="true" />
            </span>
            <div>
              <h3>Cierras el turno con arqueo</h3>
              <p>Comparas lo cobrado con lo que hay en la caja.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
