import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "../db/prisma";
import type { CargoPersonal } from "../../features/personal/cargos";
import { cuentaPersonalActiva } from "./gestion-personal";
import { duracionSesionCowPay, limitarVencimientoSesion } from "./duracion-sesion";

type ModeloPersonal = "Mesero" | "Cocina" | "Cajero";

// Reutiliza el flujo de acceso con tablas, rutas y cookies independientes para cada cargo.
function configurarAccesoPersonal(modelo: ModeloPersonal, area: string, cargo: CargoPersonal) {
  return betterAuth({
    // Para caja, la URL empieza por /api/auth/caja y el nombre de su cookie por cowpay-caja.
    basePath: `/api/auth/${area}`,
    advanced: { cookiePrefix: `cowpay-${area}` },
    // Conecta Better Auth con PostgreSQL por medio de Prisma.
    database: prismaAdapter(prisma, {
      provider: "postgresql",
      transaction: true,
    }),
    // restauranteId vincula la cuenta al negocio. input: false protege el estado de la cuenta.
    user: {
      modelName: modelo,
      additionalFields: {
        restauranteId: { type: "string", required: true },
        activo: { type: "boolean", required: false, defaultValue: true, input: false },
      },
    },
    // Con modelo="Cajero", estos nombres apuntan a CredencialCajero y SessionCajero.
    account: { modelName: `Credencial${modelo}` },
    session: { modelName: `Session${modelo}`, ...duracionSesionCowPay },
    // Better Auth espera la consulta antes de abrir la sesión. Si devuelve false, el usuario no entra.
    databaseHooks: {
      session: {
        create: {
          before: async (sesion) => (await cuentaPersonalActiva(cargo, sesion.userId))
            ? limitarVencimientoSesion(sesion)
            : false,
        },
      },
    },
    verification: { modelName: `Verificacion${modelo}` },
    emailAndPassword: { enabled: true, autoSignIn: false },
    // Las cuentas y sus cambios se gestionan desde el panel de Admin.
    disabledPaths: ["/sign-up/email", "/update-user"],
    plugins: [nextCookies()],
  });
}

// Los archivos mesero.ts, cocina.ts y caja.ts toman su configuración de este objeto.
export const accesosPersonal = {
  mesero: {
    auth: configurarAccesoPersonal("Mesero", "mesero", "MESERO"),
    buscarPorCorreo: (email: string) =>
      prisma.mesero.findUnique({ where: { email }, select: { id: true } }),
  },
  cocina: {
    auth: configurarAccesoPersonal("Cocina", "cocina", "COCINA"),
    buscarPorCorreo: (email: string) =>
      prisma.cocina.findUnique({ where: { email }, select: { id: true } }),
  },
  caja: {
    auth: configurarAccesoPersonal("Cajero", "caja", "CAJA"),
    buscarPorCorreo: (email: string) =>
      prisma.cajero.findUnique({ where: { email }, select: { id: true } }),
  },
};
