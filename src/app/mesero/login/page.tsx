import { EntrarPage } from "../../../features/mesero/pages/EntrarPage";

// El ingreso queda fuera de (panel) para permitir el acceso sin sesión.
export default function Page() {
  // EntrarPage envía las credenciales a /api/auth/mesero y abre el panel al iniciar sesión.
  return <EntrarPage />;
}
