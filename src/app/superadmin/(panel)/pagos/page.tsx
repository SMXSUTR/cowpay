import { SeccionSuperadminPage } from "../../../../features/superadmin/pages/SeccionSuperadminPage";

// Esta sección reserva el acceso al historial de pagos y transacciones de la plataforma.
export default function Page() {
  // `SeccionSuperadminPage` muestra la descripción que recibe de esta ruta. La consulta de pagos sigue pendiente.
  return (
    <SeccionSuperadminPage
      titulo="Pagos"
      descripcion="Aquí se podrá revisar el historial de transacciones y el estado de los pagos."
    />
  );
}
