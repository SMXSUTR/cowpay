import { Receipt, ShoppingBag, UtensilsCrossed, Wallet } from "lucide-react";

// Datos de ejemplo para el tablero de Admin.
export const resumenDelDia = [
  { titulo: "Ventas del día", valor: "$2,450,000 COP", Icono: Wallet, color: "morado", nota: "+12% vs. ayer" },
  { titulo: "Pedidos activos", valor: "18", Icono: ShoppingBag, color: "azul" },
  { titulo: "Platos servidos hoy", valor: "124", Icono: UtensilsCrossed, color: "verde" },
  { titulo: "Ticket promedio", valor: "$45,000 COP", Icono: Receipt, color: "naranja" },
];

export const alertasInventario = [
  { nombre: "Queso costeño", detalle: "Quedan sólo 2 kg", nivel: "advertencia" },
  { nombre: "Harina de maíz", detalle: "Quedan sólo 3 kg", nivel: "advertencia" },
  { nombre: "Aguacate", detalle: "Totalmente agotado", nivel: "critico" },
];

// `as const` conserva los estados como valores literales para que `InicioAdminPage` pueda traducirlos a clases CSS.
export const ordenesRecientes = [
  { numero: "#1084", platos: "Arepa de choclo con queso x2, Limonada de coco x2", total: "$38,000 COP", metodo: "CowPay PSE", estado: "Completado" },
  { numero: "#1083", platos: "Picada mixta familiar x1, Arepa reina pepiada x2", total: "$75,000 COP", metodo: "CowPay Visa", estado: "Completado" },
  { numero: "#1082", platos: "Arepa de carne mechada x3, Jugo natural x3", total: "$52,000 COP", metodo: "CowPay Mastercard", estado: "Procesando" },
  { numero: "#1081", platos: "Arepa de choclo x1, Chocolito caliente x1", total: "$18,000 COP", metodo: "CowPay Nequi", estado: "Pendiente" },
  { numero: "#1080", platos: "Picada familiar x1, Gaseosa Colombiana 1.5L", total: "$110,000 COP", metodo: "CowPay PSE", estado: "Completado" },
] as const;

// Cada elemento aporta el nombre, el número ficticio de pedidos y la ruta de su imagen para el ranking.
export const platosMasVendidos = [
  { nombre: "Arepa de choclo con queso", pedidos: 48, foto: "/media/admin/arepa-choclo.jpeg" },
  { nombre: "Arepa reina pepiada", pedidos: 36, foto: "/media/admin/arepa-reina-pepiada.jpeg" },
  { nombre: "Picada mixta familiar", pedidos: 28, foto: "/media/admin/picada-mixta.jpeg" },
  { nombre: "Arepa de carne mechada", pedidos: 22, foto: "/media/admin/arepa-carne-mechada.jpeg" },
];
