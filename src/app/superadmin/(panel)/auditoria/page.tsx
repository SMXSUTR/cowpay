import { SeccionSuperadminPage } from "../../../../features/superadmin/pages/SeccionSuperadminPage";

// La ruta presenta el alcance previsto de la auditoría. El historial de cambios aún está por implementar.
export default function Page() {
  // El título y la descripción se pasan como props a `SeccionSuperadminPage`, la plantilla compartida de secciones pendientes.
  return (
    <SeccionSuperadminPage
      titulo="Auditoría"
      descripcion="Aquí se podrá consultar el historial de acciones y cambios realizados en la plataforma."
    />
  );
}
