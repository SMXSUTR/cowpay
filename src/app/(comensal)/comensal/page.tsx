// Inicio de la cuenta privada. El saludo usa el nombre de la sesión y las tarjetas se alimentan de datos de ejemplo.
import { InicioComensalPage } from "../../../features/comensal/pages/InicioComensalPage";
import { requerirSesionComensal } from "../../../server/auth/comensal";

export default async function Page() {
  // La sesión aporta user.name. InicioComensalPage lo usa para el saludo y mantiene separados los datos de demostración.
  const { user } = await requerirSesionComensal();
  return <InicioComensalPage nombre={user.name} />;
}
