import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { accesosPersonal } from "./personal";

// Usa los modelos de Mesero de la configuración compartida por los tres cargos.
export const authMesero = accesosPersonal.mesero.auth;

// El panel llama a esta funcion antes de mostrarse para comprobar que el navegador tenga una sesion valida.
export const requerirSesionMesero = cache(async () => {
  const session = await authMesero.api.getSession({ headers: await headers() });

  // El objeto user incluye activo porque personal.ts lo declara como campo adicional.
  if (!session || !session.user.activo) {
    redirect("/mesero/login");
  }

  return session;
});
