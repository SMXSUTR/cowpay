import { InventarioPage } from "../../../../features/admin/pages/InventarioPage";

// El panel protege esta ruta. La lista de ingredientes sigue siendo una vista provisional.
export default function Page() {
  // `InventarioPage` vive en `features/admin` y por ahora se renderiza sin datos ni formularios del servidor.
  return <InventarioPage />;
}
