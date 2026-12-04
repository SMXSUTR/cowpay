"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authCocina } from "./cocina";

// Acción del servidor: cierra la sesión de cocina y vuelve al login.
// La usa el botón "Cerrar sesión" del header.
export async function cerrarSesionCocina() {
  // Espera el cierre de sesión antes de navegar. Los encabezados identifican el navegador.
  await authCocina.api.signOut({ headers: await headers() });
  redirect("/cocina/login");
}
