import styles from "../styles/CuentaMesaPage.module.css";

type MeseroMeseroMesasIdCuentaPageProps = {
  id: string;
};

// Vista de muestra para consultar y dividir la cuenta de la mesa.
export function CuentaMesaPage({ id }: MeseroMeseroMesasIdCuentaPageProps) {
  return (
    <main className={styles.page}>
      {/* id viene de /mesero/mesas/[id]/cuenta. Aquí aún no se cargan los consumos. */}
      <h1>Cuenta</h1>
      <p>Responsable: Samuel Correa</p>
      <p>Aquí mostraremos: cuenta, división y enlace a cobro</p>
      <p>Identificador: {id}</p>
    </main>
  );
}
