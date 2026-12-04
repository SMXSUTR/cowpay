// Ruta pública reservada para la política de cookies.
import { LegalCookiesPage } from "../../../../features/publico/pages/LegalCookiesPage";

export default function Page() {
  // El enlace legal del pie abre esta ruta y LegalCookiesPage aporta el texto provisional.
  return <LegalCookiesPage />;
}
