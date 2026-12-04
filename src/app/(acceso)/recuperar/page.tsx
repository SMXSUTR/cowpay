// Ruta pública para solicitar por correo un enlace de recuperación de contraseña.
import { RecuperarPage } from "../../../features/comensal/pages/RecuperarPage";

export default function Page() {
  // RecuperarPage gestiona el formulario y cambia a la confirmación cuando Better Auth acepta la solicitud.
  return <RecuperarPage />;
}
