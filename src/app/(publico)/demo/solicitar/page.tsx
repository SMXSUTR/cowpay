// Ruta pública para solicitar una demostración. Actualmente abre la pantalla provisional del formulario.
import { SolicitarDemoPage } from "../../../../features/publico/pages/SolicitarDemoPage";

export default function Page() {
  // El layout público añade navegación y pie alrededor de SolicitarDemoPage. La vista solo reserva el espacio del formulario.
  return <SolicitarDemoPage />;
}
