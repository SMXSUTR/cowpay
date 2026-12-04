// Encabezado sencillo del recorrido de mesa. Usa los enlaces de prueba de ComensalNav.
import { ComensalNav } from "./ComensalNav";
import styles from "../styles/ComensalHeader.module.css";

export function ComensalHeader() {
  // El layout de /r del comensal monta este componente. ComensalNav pone los accesos al recorrido de prueba debajo del rótulo.
  return (
    <header className={styles.header}>
      <p>Cowpay; Comensal</p>
      <ComensalNav />
    </header>
  );
}
