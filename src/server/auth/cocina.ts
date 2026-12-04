import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { accesosPersonal } from "./personal";

// Configuración de Better Auth para las cuentas de cocina (definida en personal.ts).
export const authCocina = accesosPersonal.cocina.auth;

// Revisa la sesión de cocina en el servidor. Si no hay sesión o la cuenta está
// desactivada, manda al login. cache() evita repetir la consulta en la misma página.
export const requerirSesionCocina = cache(async () => {
  const session = await authCocina.api.getSession({ headers: await headers() });

  // El objeto user incluye activo porque personal.ts lo declara como campo adicional.
  if (!session || !session.user.activo) {
    redirect("/cocina/login");
  }

  return session;
});

// Consulta el nombre del restaurante al que pertenece la cuenta de cocina.
// El panel entrega el ID de su sesión y se consulta el nombre para mostrarlo.
export const consultarRestauranteCocina = cache(async (restauranteId: string) =>
  prisma.restaurante.findUnique({
    where: { id: restauranteId },
    select: { nombre: true },
  }),
);
