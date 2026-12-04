// Ruta pública reservada para las preguntas frecuentes completas, enlazada desde la portada.
import { PreguntasFrecuentesPage } from "../../../features/publico/pages/PreguntasFrecuentesPage";

export default function Page() {
  // La ruta recibe el enlace «Ver todas las preguntas» de InicioPublicoPage y abre la vista provisional.
  return <PreguntasFrecuentesPage />;
}
