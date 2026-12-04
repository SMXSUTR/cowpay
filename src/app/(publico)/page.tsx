// Portada pública de CowPay. Sus secciones sirven como destinos de los enlaces del encabezado y el pie.
import { InicioPublicoPage } from "../../features/publico/pages/InicioPublicoPage";

export default function HomePage() {
  // InicioPublicoPage contiene los id de sección, como planes y restaurantes, a los que apuntan los enlaces de la portada.
  return <InicioPublicoPage />;
}