import { EntrarPage } from "../../../features/superadmin/pages/EntrarPage";

// El acceso de superadmin queda fuera de (panel) para que pueda abrirse antes de iniciar sesión.
export default function Page() {
  // `EntrarPage` selecciona el flujo de `superadmin` en el formulario de credenciales compartido.
  return <EntrarPage />;
}
