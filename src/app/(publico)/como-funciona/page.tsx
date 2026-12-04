// Ruta pública independiente para explicar el recorrido desde escanear el QR hasta pagar.
import { ComoFuncionaPage } from "../../../features/publico/pages/ComoFuncionaPage";

export default function Page() {
  // La ruta entrega la vista provisional. Los tres pasos visibles de la portada están en InicioPublicoPage.
  return <ComoFuncionaPage />;
}
