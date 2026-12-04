// Nombres y rutas de los cargos que usan el flujo de recuperación del personal.
export const cargosPersonal = {
  MESERO: { nombre: "Mesero", ruta: "/mesero" },
  COCINA: { nombre: "Cocina", ruta: "/cocina" },
  CAJA: { nombre: "Cajero", ruta: "/caja" },
} as const;

// El tipo se deriva del catálogo para mantener los valores válidos en un solo sitio.
export type CargoPersonal = keyof typeof cargosPersonal;

// Acepta únicamente claves propias del catálogo al validar un cargo recibido.
export function esCargoPersonal(valor: unknown): valor is CargoPersonal {
  return typeof valor === "string" && Object.hasOwn(cargosPersonal, valor);
}
