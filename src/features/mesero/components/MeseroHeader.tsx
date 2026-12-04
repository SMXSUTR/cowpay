import Image from "next/image";
import { MeseroNav } from "./MeseroNav";
import styles from "../styles/MeseroHeader.module.css";

let ruta_del_logo_de_cowpay = "/media/compartido/logo-cowpay-removebg.png";

// Contenedor del logo y la navegación que comparte todo el panel del mesero.
export function MeseroHeader() {
  return (
    <header className={styles.header}>
        <Image
          src={ruta_del_logo_de_cowpay}
          alt="Cowpay logo"
          width={240}
          height={65}
          className={styles.logo}
        />
      {/* MeseroNav maneja la selección de la ruta y la apertura del menú móvil. */}
      <MeseroNav />
    </header>
  );
}
