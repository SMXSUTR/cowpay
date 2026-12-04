import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { enviarCorreoRestablecimiento } from "./correo-restablecimiento";
import { duracionSesionCowPay, limitarVencimientoSesion } from "./duracion-sesion";

// El corte invalida una sesión iniciada en paralelo con la revocación.
function buscarAdminActivo(id: string, inicioSesion: Date) {
  // where exige el ID, una cuenta activa y que la sesión sea posterior al último corte.
  // OR permite también entrar si nunca se revocaron sesiones de esa cuenta.
  return prisma.admin.findUnique({
    where: {
      id,
      activo: true,
      OR: [{ sesionesRevocadasEn: null }, { sesionesRevocadasEn: { lt: inicioSesion } }],
    },
    select: { id: true },
  });
}

// Better Auth usa las tablas y la cookie de Admin. Superadmin da de alta estas cuentas.
export const authAdmin = betterAuth({
  basePath: "/api/auth/admin",
  advanced: { cookiePrefix: "cowpay-admin" },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  user: {
    modelName: "Admin",
    additionalFields: {
      restauranteId: { type: "string", required: true },
    },
  },
  account: { modelName: "CredencialAdmin" },
  verification: { modelName: "VerificacionAdmin" },
  session: { modelName: "SessionAdmin", ...duracionSesionCowPay },
  // Better Auth revisa esta función antes de abrir una sesión nueva.
  databaseHooks: {
    session: {
      create: {
        before: async (sesion) => {
          if (!(await buscarAdminActivo(sesion.userId, sesion.createdAt))) {
            throw new APIError("FORBIDDEN", { message: "No se puede iniciar sesión con esta cuenta." });
          }
          return limitarVencimientoSesion(sesion);
        },
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: enviarCorreoRestablecimiento,
  },
  disabledPaths: ["/sign-up/email", "/update-user"],
  plugins: [nextCookies()],
});

// Además de validar la cookie, comprueba si se desactivó la cuenta o se revocó su sesión.
export const requerirSesionAdmin = cache(async () => {
  const session = await authAdmin.api.getSession({ headers: await headers() });

  if (!session || !(await buscarAdminActivo(session.user.id, session.session.createdAt))) {
    redirect("/admin/login");
  }

  return session;
});

export const obtenerIdentidadAdmin = cache(async () => {
  const session = await requerirSesionAdmin();
  // El ID sale de la sesión validada. select pide a PostgreSQL solo el nombre.
  const restaurante = await prisma.restaurante.findUnique({
    where: { id: session.user.restauranteId },
    select: { nombre: true },
  });

  if (!restaurante) {
    notFound();
  }

  return {
    nombreAdministrador: session.user.name,
    nombreRestaurante: restaurante.nombre,
  };
});
