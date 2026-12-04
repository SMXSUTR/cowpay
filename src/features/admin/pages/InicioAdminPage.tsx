import { Clock, CreditCard, TrendingUp, TriangleAlert } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { alertasInventario, ordenesRecientes, platosMasVendidos, resumenDelDia } from "../datosEjemploInicio";
import styles from "../styles/InicioAdminPage.module.css";

// Cada estado de pedido selecciona una clase del CSS Module para darle un estilo distinto.
const claseEstado = {
  Completado: styles.completado,
  Procesando: styles.procesando,
  Pendiente: styles.pendiente,
};

// El nombre y las solicitudes llegan del servidor. Las métricas, alertas y órdenes usan datos de ejemplo.
export function InicioAdminPage({
  nombreAdministrador,
  nombreRestaurante,
  solicitudesPendientes,
}: {
  nombreAdministrador: string;
  nombreRestaurante: string;
  solicitudesPendientes: number;
}) {
  return (
    <div className={styles.pagina}>
      <header>
        <h1 className={styles.titulo}>Buen día {nombreAdministrador}</h1>
        <p className={styles.subtitulo}>
          Aquí tienes el estado actual de {nombreRestaurante} y los cobros procesados con CowPay hoy.
        </p>
      </header>

      {/* La alerta solo se muestra si hay solicitudes que atender y enlaza directamente con esa bandeja. */}
      {solicitudesPendientes > 0 && (
        <p>
          <Link href="/admin/personal#solicitudes">
            {solicitudesPendientes === 1 ? "1 solicitud de contraseña pendiente" : `${solicitudesPendientes} solicitudes de contraseña pendientes`}
          </Link>
        </p>
      )}

      <section className={styles.tarjetas} aria-label="Resumen del día">
        {resumenDelDia.map(({ titulo, valor, Icono, color, nota }) => (
          <article className={styles.tarjeta} key={titulo}>
            <div className={styles.cabecera}>
              <p className={styles.tarjetaTitulo}>{titulo}</p>
              <span className={`${styles.icono} ${styles[color]}`}>
                <Icono size={16} aria-hidden="true" />
              </span>
            </div>
            <p className={styles.tarjetaValor}>{valor}</p>
            {nota && (
              <p className={styles.tarjetaNota}>
                <TrendingUp size={12} aria-hidden="true" />
                {nota}
              </p>
            )}
          </article>
        ))}
      </section>

      <div className={styles.columnas}>
        <div className={styles.columnaIzquierda}>
          <section className={styles.panel}>
            <div className={styles.cabecera}>
              <h2 className={styles.panelTitulo}>Alertas de Inventario</h2>
              <span className={styles.insignia}>3 críticos</span>
            </div>

            <ul className={styles.lista}>
              {alertasInventario.map(({ nombre, detalle, nivel }) => {
                const critica = nivel === "critico";
                const Icono = critica ? TriangleAlert : Clock;
                const clase = critica ? styles.alertaCritica : styles.alertaAdvertencia;

                return (
                  <li className={`${styles.alerta} ${clase}`} key={nombre}>
                    <span className={`${styles.icono} ${styles.iconoAlerta}`}>
                      <Icono size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <p className={styles.nombreElemento}>{nombre}</p>
                      <p className={styles.detalleElemento}>{detalle}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className={styles.panel}>
            <h2 className={styles.panelTitulo}>Platos más vendidos hoy</h2>

            <ol className={styles.lista}>
              {platosMasVendidos.map(({ nombre, pedidos, foto }, indice) => (
                <li className={styles.plato} key={nombre}>
                  <span className={styles.posicion}>{indice + 1}</span>
                  <Image src={foto} alt="" width={40} height={40} className={styles.fotoPlato} />
                  <div>
                    <p className={styles.nombreElemento}>{nombre}</p>
                    <p className={styles.detalleElemento}>{pedidos} pedidos</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className={styles.panel}>
          <h2 className={styles.panelTitulo} id="titulo-ordenes-admin">Órdenes Recientes (Pasarela CowPay)</h2>

          <div className={styles.tablaEnvoltura} role="region" aria-labelledby="titulo-ordenes-admin" tabIndex={0}>
            <table className={styles.tabla}>
              <thead>
                <tr>
                  <th>Orden</th>
                  <th>Platos</th>
                  <th>Total</th>
                  <th>Método pago</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {/* `map` convierte cada orden de ejemplo en una fila. El número de orden identifica la fila para React. */}
                {ordenesRecientes.map(({ numero, platos, total, metodo, estado }) => (
                  <tr key={numero}>
                    <td className={styles.numeroOrden}>{numero}</td>
                    <td>{platos}</td>
                    <td className={styles.total}>{total}</td>
                    <td>
                      <span className={styles.metodo}>
                        <CreditCard size={14} aria-hidden="true" />
                        {metodo}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.estado} ${claseEstado[estado]}`}>{estado}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
