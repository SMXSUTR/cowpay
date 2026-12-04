import { RecuperarPage } from "../../../features/admin/pages/RecuperarPage";

export const metadata = { robots: { index: false, follow: false } };

// La pantalla pública inicia la solicitud del enlace de recuperación para cuentas de administrador.
export default function Page() {
  // `RecuperarPage` envía el correo a Better Auth desde el navegador y prepara el retorno a /admin/restablecer.
  return <RecuperarPage />;
}
