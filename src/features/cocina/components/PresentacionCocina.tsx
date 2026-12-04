import { Check, Clock, TriangleAlert } from "lucide-react";
import Image from "next/image";
import styles from "../styles/EntrarPage.module.css";

// Panel izquierdo con la foto, compartido por el login y la recuperación de cocina.
export function PresentacionCocina() {
  // EntrarPage coloca esta sección junto al formulario. Ambos comparten el mismo módulo de estilos.
  return (
    <section className={styles.presentacion}>
      {/* Logo en versión clara para que se vea sobre la foto */}
      <Image
        src="/media/cocina/logo.png"
        alt="Cowpay"
        width={953}
        height={262}
        loading="eager"
        className={styles.logo}
      />

      <div className={styles.mensaje}>
        {/* Título con la segunda línea resaltada en el color del área */}
        <h1>
          Los pedidos llegan
          <br />
          <span className={styles.acento}>directo a tu cocina.</span>
        </h1>
        <p>CowPay conecta la cocina con las mesas y los meseros.</p>
        {/* Lo que puede hacer cocina con CowPay */}
        <ul className={styles.beneficios}>
          <li>
            <span className={styles.iconoBeneficio}>
              <Clock size={20} aria-hidden="true" />
            </span>
            <div>
              <h3>Ves el tiempo de cada pedido</h3>
              <p>El reloj cambia de color si un pedido se demora.</p>
            </div>
          </li>
          <li>
            <span className={styles.iconoBeneficio}>
              <TriangleAlert size={20} aria-hidden="true" />
            </span>
            <div>
              <h3>Observaciones resaltadas</h3>
              <p>Las notas de la mesa llegan bien visibles.</p>
            </div>
          </li>
          <li>
            <span className={styles.iconoBeneficio}>
              <Check size={20} aria-hidden="true" />
            </span>
            <div>
              <h3>Avisas al mesero al instante</h3>
              <p>Marcas el pedido listo y el mesero recibe el aviso.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
