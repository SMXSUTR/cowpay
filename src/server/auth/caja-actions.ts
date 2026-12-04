"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authCaja } from "./caja";

// Acción del servidor: cierra la sesión de caja y vuelve al login.
// La usa el botón "Cerrar sesión" del header.
export async function cerrarSesionCaja() {
  // Better Auth usa la cookie que llega en los encabezados para cerrar la sesión correcta.
  await authCaja.api.signOut({ headers: await headers() });
  redirect("/caja/login");
}
