// Datos fijos de demostración. Más adelante vendrán del backend.

// Columnas por las que pasa un pedido en el tablero.
export type EstadoPedido = "recibido" | "preparacion" | "listo";

// Un plato dentro del pedido; la nota es opcional.
export type PlatoPedido = {
  cantidad: number;
  nombre: string;
  nota?: string;
};

// Pedido tal como lo muestra el tablero. minutos = tiempo desde que llegó.
export type PedidoCocina = {
  id: number;
  mesa: number;
  mesero: string;
  minutos: number;
  estado: EstadoPedido;
  platos: PlatoPedido[];
  observacion?: string;
};

// Turno que se muestra en el header.
export const turnoEjemplo = {
  hora: "8:42 p.m.",
  nombre: "Turno noche",
};

// Contadores que no cambian en la demostración.
export const resumenTurnoEjemplo = {
  tiempoPromedio: "14 min",
  atendidosEnTurno: 23,
};

// Después de estos minutos, el pedido se marca como pasado de tiempo.
// El tablero usa el mismo umbral para su contador que TarjetaPedido para el color del reloj.
export const MINUTOS_LIMITE = 15;

// Cinco pedidos de ejemplo repartidos en las tres columnas.
// InicioCocinaPage usa esta lista como estado inicial del tablero.
export const pedidosEjemplo: PedidoCocina[] = [
  {
    id: 249,
    mesa: 2,
    mesero: "Andrés",
    minutos: 1,
    estado: "recibido",
    platos: [
      { cantidad: 2, nombre: "Bandeja paisa", nota: "Sin chicharrón" },
      { cantidad: 1, nombre: "Limonada de coco" },
    ],
  },
  {
    id: 250,
    mesa: 3,
    mesero: "Camila",
    minutos: 4,
    estado: "recibido",
    platos: [
      { cantidad: 1, nombre: "Ajiaco santafereño" },
      { cantidad: 2, nombre: "Jugo de mango", nota: "Uno en leche" },
    ],
    observacion: "Sin cilantro en el ajiaco, la señora es alérgica.",
  },
  {
    id: 246,
    mesa: 5,
    mesero: "Andrés",
    minutos: 16,
    estado: "preparacion",
    platos: [
      { cantidad: 1, nombre: "Trucha al ajillo", nota: "Punto medio" },
      { cantidad: 1, nombre: "Patacón con hogao" },
      { cantidad: 2, nombre: "Limonada natural" },
    ],
  },
  {
    id: 247,
    mesa: 8,
    mesero: "Camila",
    minutos: 11,
    estado: "preparacion",
    platos: [
      { cantidad: 3, nombre: "Arepa de choclo", nota: "Una sin queso" },
      { cantidad: 1, nombre: "Chocolate santafereño" },
    ],
    observacion: "Mesa con niños, servir tibio.",
  },
  {
    id: 245,
    mesa: 1,
    mesero: "Camila",
    minutos: 18,
    estado: "listo",
    platos: [
      { cantidad: 1, nombre: "Sancocho de gallina", nota: "Sin cebolla" },
      { cantidad: 1, nombre: "Arroz blanco" },
    ],
  },
];
