import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { enviarCorreoRestablecimiento } from "./correo-restablecimiento";
import { proveedorGoogleComensal } from "./google-comensal";
import { duracionSesionCowPay, vencimientoAlCrearSesion } from "./duracion-sesion";

// El comensal puede crear su cuenta, iniciar sesión con su usuario y usar Google si está configurado.
export const authComensal = betterAuth({
  basePath: "/api/auth/comensal",
  advanced: { cookiePrefix: "cowpay-comensal" },
  // Cuando llega un login, el adaptador permite que Better Auth lea y escriba
  // en PostgreSQL con el cliente Prisma de ../db/prisma.ts.
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    // Si la operación requiere varios cambios juntos, Prisma los puede guardar como un grupo.
    transaction: true,
  }),
  // Better Auth busca al usuario por correo o por username en Comensal.
  // Para validar su clave compara lo escrito con el hash de CredencialComensal.
  user: { modelName: "Comensal" },
  account: {
    modelName: "CredencialComensal",
    // Al volver de Google, Better Auth usa la cookie para validar que el navegador inició el flujo.
    storeStateStrategy: "cookie",
  },
  // Si la clave coincide, guarda una sesión ligada al usuario y envía su cookie al navegador.
  session: { modelName: "SessionComensal", ...duracionSesionCowPay },
  databaseHooks: { session: vencimientoAlCrearSesion },
  verification: { modelName: "VerificacionComensal" },
  emailAndPassword: {
    enabled: true,
    sendResetPassword: enviarCorreoRestablecimiento,
    revokeSessionsOnPasswordReset: true,
  },
  // Si faltan las credenciales de Google, Better Auth inicializa el acceso sin ese proveedor.
  socialProviders: proveedorGoogleComensal ? { google: proveedorGoogleComensal } : {},
  onAPIError: { errorURL: "/login" },
  plugins: [username({ displayUsername: false }), nextCookies()],
});

// cache reutiliza la consulta si el layout y la página piden la sesión en el mismo render.
export const requerirSesionComensal = cache(async () => {
  // headers() lee la petición actual, incluida la cookie. Better Auth usa sus
  // datos para encontrar la sesión y comprobar si sigue vigente.
  const sesion = await authComensal.api.getSession({ headers: await headers() });

  if (!sesion) redirect("/login");

  return sesion;
});
