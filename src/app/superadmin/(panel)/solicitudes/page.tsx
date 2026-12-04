import { SolicitudesPage } from "../../../../features/superadmin/pages/SolicitudesPage";

// Esta ruta del panel monta la vista provisional de solicitudes de restaurantes.
export default function Page() {
  // El layout protege y enmarca la ruta. `SolicitudesPage` se encarga del contenido provisional.
  return <SolicitudesPage />;
}
