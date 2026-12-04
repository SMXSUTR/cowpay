import { AbrirCajaPage } from "../../../../features/caja/pages/AbrirCajaPage";
import { requerirSesionCaja } from "../../../../server/auth/caja";

// /caja/abrir: pide la sesión de caja y pasa el nombre del cajero a la pantalla.
export default async function Page() {
  const { user } = await requerirSesionCaja();

  // AbrirCajaPage recibe solo el nombre que muestra junto al formulario de apertura.
  return <AbrirCajaPage nombreCajero={user.name} />;
}
