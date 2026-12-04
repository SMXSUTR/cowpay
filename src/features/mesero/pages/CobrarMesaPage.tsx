import styles from "../styles/CobrarMesaPage.module.css";

type MeseroMeseroMesasIdCobrarPageProps = {
  id: string;
};

// Vista de muestra del cobro en efectivo. Solo muestra el identificador de la mesa.
export function CobrarMesaPage({ id }: MeseroMeseroMesasIdCobrarPageProps) {
  return (
    <main className={styles.page}>
      {/* id viene de /mesero/mesas/[id]/cobrar. Aún no hay una acción que guarde pagos. */}
      <h1>Registro de efectivo simulado</h1>
      <p>Responsable: Samuel Correa</p>
      <p>Aquí mostraremos: registro de efectivo simulado</p>
      <p>Identificador: {id}</p>
    </main>
  );
}
