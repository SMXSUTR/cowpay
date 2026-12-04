import { ArrowDownRight, ArrowUpRight, Building2, ClipboardCheck, TrendingUp } from "lucide-react";

// Valores de demostración del tablero de Superadmin.
export const indicadores = [
  {
    titulo: "Restaurantes activos", valor: "384", Icono: Building2, color: "green",
    nota: "+12 este mes", IconoNota: ArrowUpRight, tono: "positive",
  },
  {
    titulo: "Restaurantes suspendidos", valor: "12", Icono: Building2, color: "red",
    nota: "-2 esta semana", IconoNota: ArrowDownRight, tono: "negative",
  },
  {
    titulo: "Transacciones del día", valor: "4,821", Icono: TrendingUp, color: "blue",
    nota: "+8.4% vs ayer", IconoNota: ArrowUpRight, tono: "positive",
  },
  {
    titulo: "Solicitudes por revisar", valor: "9", Icono: ClipboardCheck, color: "yellow",
    nota: "Urgentes", IconoNota: ArrowDownRight, tono: "negative",
  },
];

export const alertas = [
  { color: "alertRed", mensaje: "Falla de conexión en la API de pagos del Banco Nacional.", tiempo: "10m" },
  { color: "alertYellow", mensaje: "El restaurante “Burger Joint” superó el límite de intentos.", tiempo: "1h" },
  { color: "alertBlue", mensaje: "Mantenimiento preventivo programado para las 02:00 AM.", tiempo: "3h" },
];

// Las alturas son porcentajes fijos que el gráfico usa como estilos para las barras.
export const dias = [
  { dia: "Lun", altura: "42%" },
  { dia: "Mar", altura: "58%" },
  { dia: "Mié", altura: "49%" },
  { dia: "Jue", altura: "72%" },
  { dia: "Vie", altura: "65%" },
  { dia: "Sáb", altura: "84%" },
  { dia: "Dom", altura: "74%" },
];

// Las fechas y los estados son de ejemplo. La página convierte cada estado en una clase CSS de la tabla.
export const actividad = [
  {
    restaurante: "La Birra Bar",
    accion: "Actualización de plan premium",
    categoria: "Plan",
    fecha: "Hoy, 10:24 AM",
    estado: "Completado",
  },
  {
    restaurante: "Pizzería Nápoles",
    accion: "Solicitud de afiliación",
    categoria: "Solicitud",
    fecha: "Hoy, 09:15 AM",
    estado: "Pendiente",
  },
  {
    restaurante: "Sushi Club",
    accion: "Edición de menú digital",
    categoria: "Menú",
    fecha: "Ayer, 06:40 PM",
    estado: "Completado",
  },
  {
    restaurante: "Burger Joint",
    accion: "Reclamo de comisión",
    categoria: "Pagos",
    fecha: "Ayer, 02:11 PM",
    estado: "Revisión",
  },
] as const;
