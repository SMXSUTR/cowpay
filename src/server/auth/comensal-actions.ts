"use server";

import { headers } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import { authComensal } from "./comensal";

export async function cerrarSesionComensal() {
  // La cookie llega en los encabezados de la acción. Better Auth la usa para cerrar la sesión actual.
  await authComensal.api.signOut({ headers: await headers() });
  // Reemplaza la entrada actual del historial al salir del área privada.
  redirect("/login", RedirectType.replace);
}
