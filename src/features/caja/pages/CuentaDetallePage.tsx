import styles from "../styles/CuentaDetallePage.module.css";

type CajaCajaCuentasIdPageProps = {
  id: string;
};

// Pantalla en construcción: aquí irá detalle, división y registro de cobro simulado.
// Por ahora muestra el título y quién es el responsable.
export function CuentaDetallePage({ id }: CajaCajaCuentasIdPageProps) {
  return (
    <main className={styles.page}>
      {/* El id llega de [id] en /caja/cuentas/[id]. Aún no se consulta la cuenta. */}
      <h1>Detalle</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: detalle, división y registro de cobro simulado</p>
      <p>Identificador: {id}</p>
    </main>
  );
}
