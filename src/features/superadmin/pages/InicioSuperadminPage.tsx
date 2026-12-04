import { CalendarDays, CircleAlert } from "lucide-react";
import { actividad, alertas, dias, indicadores } from "../datosEjemploInicio";
import styles from "../styles/InicioSuperadminPage.module.css";

const formatoFecha = new Intl.DateTimeFormat("es-CO", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const claseEstado = {
  Completado: styles.statusDone,
  Pendiente: styles.statusPending,
  "Revisión": styles.statusReview,
};

// El saludo usa la cuenta de la sesión. Los indicadores, alertas y actividad ilustran el futuro tablero.
export function InicioSuperadminPage({ nombre }: { nombre: string }) {
  // La fecha se formatea para Colombia al renderizar el tablero. Los valores del gráfico vienen del módulo de ejemplo.
  const fecha = formatoFecha.format(new Date());

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <h1>Buenos días, {nombre}</h1>
          <p>Aquí está el estado general de CowPay hoy.</p>
        </div>
        <div className={styles.date}>
          <CalendarDays size={16} aria-hidden="true" />
          <span>{fecha}</span>
        </div>
      </header>

      <p className={styles.demoNote}>Panel visual con datos de demostración</p>

      <section className={styles.metrics} aria-label="Indicadores generales">
        {indicadores.map(({ titulo, valor, Icono, color, nota, IconoNota, tono }) => (
          <article className={styles.metric} key={titulo}>
            <div className={styles.metricTop}>
              <span>{titulo}</span>
              <span className={`${styles.metricIcon} ${styles[color]}`}>
                <Icono size={17} aria-hidden="true" />
              </span>
            </div>
            <strong>{valor}</strong>
            <small className={styles[tono]}>
              <IconoNota size={13} aria-hidden="true" /> {nota}
            </small>
          </article>
        ))}
      </section>

      <section className={styles.overview}>
        <article className={styles.card}>
          <div className={styles.cardHeading}>
            <div>
              <h2>Volumen de transacciones</h2>
              <p>Últimos 7 días · valores de ejemplo</p>
            </div>
            <span className={styles.total}>Total semanal: $159k</span>
          </div>

          <div
            className={styles.chart}
            role="img"
            aria-label="Gráfico de ejemplo de transacciones durante los últimos siete días"
          >
            {/* Cada objeto de `dias` aporta el nombre del día y la altura de su barra mediante un estilo inline. */}
            {dias.map(({ dia, altura }) => (
              <div className={styles.chartColumn} key={dia}>
                <div className={styles.barArea}>
                  <span className={styles.bar} style={{ height: altura }} />
                </div>
                <span className={styles.day}>{dia}</span>
              </div>
            ))}
          </div>
        </article>

        <article className={`${styles.card} ${styles.alertsCard}`}>
          <div className={styles.cardHeading}>
            <h2>Alertas del sistema</h2>
            <CircleAlert size={17} aria-hidden="true" />
          </div>
          <ul className={styles.alertList}>
            {alertas.map(({ color, mensaje, tiempo }) => (
              <li className={`${styles.alert} ${styles[color]}`} key={mensaje}>
                <span>{mensaje}</span>
                <small>{tiempo}</small>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className={`${styles.card} ${styles.activityCard}`}>
        <div className={styles.cardHeading}>
          <h2 id="titulo-actividad-superadmin">Actividad reciente de restaurantes</h2>
          <span className={styles.historyLabel}>Actividad de demostración</span>
        </div>

        <div className={styles.tableWrap} role="region" aria-labelledby="titulo-actividad-superadmin" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Restaurante</th>
                <th scope="col">Acción realizada</th>
                <th scope="col">Categoría</th>
                <th scope="col">Fecha y hora</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {/* Cada actividad produce una fila y su estado se muestra con la clase definida en `claseEstado`. */}
              {actividad.map(({ restaurante, accion, categoria, fecha, estado }) => (
                <tr key={`${restaurante}-${accion}`}>
                  <td className={styles.restaurantName}>{restaurante}</td>
                  <td>{accion}</td>
                  <td>{categoria}</td>
                  <td>{fecha}</td>
                  <td>
                    <span className={`${styles.status} ${claseEstado[estado]}`}>{estado}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
