import Image from "next/image";
import { AdminNav } from "./AdminNav";
import styles from "../styles/AdminHeader.module.css";

let ruta_del_logo_de_cowpay = "/media/compartido/logo-cowpay-removebg.png";

// La cabecera combina la marca estática con el menú interactivo del panel.
export function AdminHeader() {
  // `AdminShell` coloca esta cabecera en la columna lateral. `AdminNav` aporta los enlaces y el menú móvil.
  return (
    <header className={styles.header}>
        <Image
          src={ruta_del_logo_de_cowpay}
          alt="Cowpay logo"
          width={240}
          height={65}
          className={styles.logo}
        />
      <AdminNav />
    </header>
  );
}
