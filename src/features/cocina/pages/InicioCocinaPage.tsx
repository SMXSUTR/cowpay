"use client";

import Link from "next/link";
import { useState } from "react";
import { Ban, CircleCheck, CookingPot, Info, ShoppingBag } from "lucide-react";
import { TarjetaPedido } from "../components/TarjetaPedido";
import {
  MINUTOS_LIMITE,
  pedidosEjemplo,
  resumenTurnoEjemplo,
  type EstadoPedido,
} from "../datosEjemplo";
import styles from "../styles/InicioCocinaPage.module.css";

// Las tres columnas del tablero y el mensaje de cada una cuando está vacía.
const columnas: {
  estado: EstadoPedido;
  titulo: string;
  vacio: { titulo: string; texto: string; icono: typeof CookingPot };
}[] = [
  {
    estado: "recibido",
    titulo: "Pedidos recibidos",
    vacio: {
      titulo: "No hay pedidos nuevos",
      texto: "Cuando una mesa envíe su pedido, aparece aquí de una vez.",
      icono: CircleCheck,
    },
  },
  {
    estado: "preparacion",
    titulo: "En preparación",
    vacio: {
      titulo: "Cocina al día",
      texto: "Nada en preparación en este momento.",
      icono: CookingPot,
    },
  },
  {
    estado: "listo",
    titulo: "Listo para entregar",
    vacio: {
      titulo: "Todo entregado",
      texto: "No hay platos esperando al mesero.",
      icono: ShoppingBag,
    },
  },
];

// Estado al que pasa cada pedido cuando se pulsa su botón.
const siguienteEstado: Record<EstadoPedido, EstadoPedido | null> = {
  recibido: "preparacion",
  preparacion: "listo",
  listo: null,
};

// Tablero de pedidos de cocina (pantalla principal).
export function InicioCocinaPage() {
  // Demostración: los cambios viven en esta pantalla y no se guardan.
  const [pedidos, setPedidos] = useState(pedidosEjemplo);
  const [entregados, setEntregados] = useState(0);

  // Pasa el pedido a la siguiente columna. Si ya estaba listo, se entrega:
  // sale del tablero y suma uno a los atendidos.
  function avanzarPedido(id: number) {
    const pedido = pedidos.find((p) => p.id === id);
    if (!pedido) return;

    const nuevoEstado = siguienteEstado[pedido.estado];

    // null representa el paso final. El pedido se retira en vez de crear una cuarta columna.
    if (nuevoEstado === null) {
      setPedidos(pedidos.filter((p) => p.id !== id));
      setEntregados(entregados + 1);
      return;
    }

    setPedidos(
      // map crea una lista nueva. Para el pedido elegido, ...p copia sus datos antes de cambiar el estado.
      pedidos.map((p) => (p.id === id ? { ...p, estado: nuevoEstado } : p)),
    );
  }

  // Contadores: pedidos sin entregar y los que pasaron el tiempo límite.
  // Los pedidos listos quedan en el tablero, pero ya no cuentan como activos ni atrasados.
  const activos = pedidos.filter((p) => p.estado !== "listo");
  const pasados = activos.filter((p) => p.minutos >= MINUTOS_LIMITE);

  return (
    <main className={styles.page}>
      <h1 className={styles.oculto}>Tablero de pedidos</h1>

      {/* Resumen del turno */}
      <section className={styles.resumen} aria-label="Resumen del turno">
        <dl className={styles.contadores}>
          <div>
            <dt>Pedidos activos</dt>
            <dd>{activos.length}</dd>
          </div>
          <div>
            <dt>Tiempo promedio hoy</dt>
            <dd>{resumenTurnoEjemplo.tiempoPromedio}</dd>
          </div>
          <div>
            <dt>Pasados de tiempo</dt>
            <dd className={pasados.length > 0 ? styles.alerta : undefined}>
              {pasados.length}
            </dd>
          </div>
          <div>
            <dt>Atendidos en el turno</dt>
            <dd>{resumenTurnoEjemplo.atendidosEnTurno + entregados}</dd>
          </div>
        </dl>

        {/* Atajo para marcar platos agotados en el menú */}
        <Link href="/cocina/menu" className={styles.agotados}>
          <Ban size={16} aria-hidden="true" />
          Marcar agotados
        </Link>
      </section>

      {/* Una columna por cada estado del pedido */}
      <div className={styles.tablero}>
        {columnas.map((columna) => {
          const enColumna = pedidos.filter((p) => p.estado === columna.estado);
          const IconoVacio = columna.vacio.icono;

          return (
            <section key={columna.estado} className={styles.columna}>
              <h2>
                {columna.titulo}
                <span className={styles.cantidad}>{enColumna.length}</span>
              </h2>

              {/* Columna vacía: muestra un mensaje; si no, las tarjetas */}
              {enColumna.length === 0 ? (
                <div className={styles.vacio}>
                  <span className={styles.iconoVacio}>
                    <IconoVacio size={22} aria-hidden="true" />
                  </span>
                  <p className={styles.vacioTitulo}>{columna.vacio.titulo}</p>
                  <p>{columna.vacio.texto}</p>
                </div>
              ) : (
                // Cada tarjeta recibe el pedido y la función que llama al pulsar su botón.
                enColumna.map((pedido) => (
                  <TarjetaPedido
                    key={pedido.id}
                    pedido={pedido}
                    onAvanzar={avanzarPedido}
                  />
                ))
              )}
            </section>
          );
        })}
      </div>

      {/* Aviso de que los pedidos son de demostración */}
      <p className={styles.nota}>
        <Info size={16} aria-hidden="true" />
        Pedidos de demostración: los cambios de estado se reinician al recargar
        la página. La actualización en tiempo real llega con el backend de
        pedidos.
      </p>
    </main>
  );
}
