// Ruta pública reservada para los términos de servicio, enlazada desde el registro.
import { LegalTerminosPage } from "../../../../features/publico/pages/LegalTerminosPage";

export default function Page() {
  // El formulario de registro enlaza a esta ruta. LegalTerminosPage aporta el marcador del documento.
  return <LegalTerminosPage />;
}
