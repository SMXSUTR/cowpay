import { RecuperarPage } from "../../../features/superadmin/pages/RecuperarPage";

// La pantalla pública solicita el enlace de recuperación para el acceso de superadmin.
export default function Page() {
  // `RecuperarPage` solicita el correo desde el navegador. El enlace devuelve al usuario a /superadmin/restablecer.
  return <RecuperarPage />;
}
