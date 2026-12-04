import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { accesosPersonal } from "./personal";

// Configuración de Better Auth para las cuentas de caja (definida en personal.ts).
export const authCaja = accesosPersonal.caja.auth;

// Revisa la sesión de caja en el servidor. Si no hay sesión o la cuenta está
// desactivada, manda al login. cache() evita repetir la consulta en la misma página.
export const requerirSesionCaja = cache(async () => {
  const session = await authCaja.api.getSession({ headers: await headers() });

  // El objeto user incluye activo porque personal.ts lo declara como campo adicional.
  if (!session || !session.user.activo) {
    redirect("/caja/login");
  }

  return session;
});

// Consulta el nombre del restaurante al que pertenece la cuenta de caja.
// La página puede mostrar el nombre sin pedir al navegador que envíe un ID de restaurante.
export const consultarRestauranteCaja = cache(async (restauranteId: string) =>
  prisma.restaurante.findUnique({
    where: { id: restauranteId },
    select: { nombre: true },
  }),
);
