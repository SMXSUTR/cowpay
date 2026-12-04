"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authAdmin } from "./admin";

// Revoca la sesión del navegador antes de volver al acceso de Admin.
export async function cerrarSesionAdmin() {
  // headers() aporta la cookie de la petición. Esperamos a que Better Auth cierre esa sesión.
  await authAdmin.api.signOut({ headers: await headers() });
  redirect("/admin/login");
}
