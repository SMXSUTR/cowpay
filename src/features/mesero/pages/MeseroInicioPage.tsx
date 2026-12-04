import Link from "next/link";
import styles from "../styles/MeseroInicioPage.module.css";

// La gráfica semanal y los contadores del salón usan datos fijos de ejemplo.
const clientesUltimosDias = [
  { dia: "Lun", cantidad: 15 },
  { dia: "Mar", cantidad: 12 },
  { dia: "Mié", cantidad: 19 },
  { dia: "Jue", cantidad: 15 },
  { dia: "Vie", cantidad: 25 },
  { dia: "Sáb", cantidad: 34 },
  { dia: "Hoy", cantidad: 39 },
];

export function MeseroInicioPage() {
  const mesasLibres = 5;
  const mesasOcupadas = 2;
  const mesasEntregadas = 1;

  return (
    <main className={styles.inicio}>
      <h1>¡Hola, Carlos!</h1>
      <p className={styles.parrafo}>Panel de control rápido y estado actual del salón</p>
      {/* Cada bloque combina el estilo de tarjeta con el color de su estado. */}
      <article className={styles.estadoMesas}>
        <div className={`${styles.mesas} ${styles.libres}`}>
          <span>{mesasLibres}</span>
          <p>Mesas Libres</p>
        </div>
        <div className={`${styles.mesas} ${styles.ocupadas}`}>
          <span>{mesasOcupadas}</span>
          <p>Mesas Ocupadas</p>
        </div>
        <div className={`${styles.mesas} ${styles.entregadas}`}>
          <span>{mesasEntregadas}</span>
          <p>Comida entregada</p>
        </div>
      </article>

      <section className={styles.resumenSemanal} aria-labelledby="clientes-semana-titulo">
        <div className={styles.encabezadoResumen}>
          <div>
            <h2 id="clientes-semana-titulo" className={styles.tituloResumen}>
              Clientes atendidos (Últimos 7 días)
            </h2>
            <p className={styles.subtituloResumen}>Cantidad de personas atendidas</p>
          </div>
          <span className={styles.totalSemanal}>Total semanal: $1.3M</span>
        </div>

        {/* Las alturas usan una escala de 50 clientes y cada etiqueta conserva el valor exacto. */}
        <div className={styles.graficoSemanal}>
          {clientesUltimosDias.map(({ dia, cantidad }) => (
            <div className={styles.diaGrafico} key={dia}>
              <div className={styles.areaBarra}>
                <span
                  className={styles.barra}
                  style={{ height: `${(cantidad / 50) * 100}%` }}
                  aria-hidden="true"
                />
              </div>
              <span className={styles.etiquetaDia}>
                {/* La etiqueta expresa la cantidad. La barra es solo una ayuda visual. */}
                {dia}: {cantidad}
              </span>
            </div>
          ))}
        </div>
      </section>

      <Link href="/mesero/mesas">Ver mesas</Link>
    </main>
  );
}
