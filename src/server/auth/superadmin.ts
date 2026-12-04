import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../db/prisma";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { enviarCorreoRestablecimiento } from "./correo-restablecimiento";
import { duracionSesionCowPay, vencimientoAlCrearSesion } from "./duracion-sesion";

// Este acceso usa credenciales y sesiones propias para administrar la plataforma completa.
export const authSuperAdmin = betterAuth({
  basePath: "/api/auth/superadmin",
  advanced: { cookiePrefix: "cowpay-superadmin" },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  // modelName le dice a Better Auth qué modelo de Prisma usa para cada dato.
  user: { modelName: "SuperAdmin" },
  account: { modelName: "CredencialSuperAdmin" },
  verification: { modelName: "VerificacionSuperAdmin" },
  session: {
    modelName: "SessionSuperAdmin",
    ...duracionSesionCowPay,
  },
  databaseHooks: { session: vencimientoAlCrearSesion },
  // Better Auth crea el enlace temporal y pasa su URL a enviarCorreoRestablecimiento.
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: enviarCorreoRestablecimiento,
  },
  disabledPaths: ["/sign-up/email"],
  plugins: [nextCookies()],
});

export const requerirSesionSuperadmin = cache(async () => {
  // El panel lee los encabezados del navegador para encontrar la cookie de este rol.
  const session = await authSuperAdmin.api.getSession({ headers: await headers() });
  if (!session) redirect("/superadmin/login");
  return session;
});
