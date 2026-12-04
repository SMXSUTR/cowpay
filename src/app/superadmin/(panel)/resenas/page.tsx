import { SeccionSuperadminPage } from "../../../../features/superadmin/pages/SeccionSuperadminPage";

// Esta sección reserva el acceso para consultar y moderar reseñas de comensales.
export default function Page() {
  // `SeccionSuperadminPage` presenta la futura sección. Las operaciones de moderación aún están pendientes.
  return (
    <SeccionSuperadminPage
      titulo="Reseñas"
      descripcion="Aquí se podrán consultar y moderar las reseñas enviadas por los comensales."
    />
  );
}
