import { SeccionSuperadminPage } from "../../../../features/superadmin/pages/SeccionSuperadminPage";

// Esta sección reserva el acceso para gestionar las cuentas del equipo interno de CowPay.
export default function Page() {
  // `SeccionSuperadminPage` presenta el texto de esta ruta. Las altas y permisos de operadores todavía están pendientes.
  return (
    <SeccionSuperadminPage
      titulo="Equipo"
      descripcion="Aquí se podrán administrar las cuentas de las personas que operan CowPay."
    />
  );
}
