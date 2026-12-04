// Ruta pública que abre la pantalla provisional de contacto de CowPay.
import { ContactoPage } from "../../../features/publico/pages/ContactoPage";

export default function Page() {
  // Esta ruta enlazada desde el pie entrega una vista sin datos de formulario ni acción de envío.
  return <ContactoPage />;
}
