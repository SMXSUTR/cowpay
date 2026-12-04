import { SolicitudDetallePage } from "../../../../../features/superadmin/pages/SolicitudDetallePage";

// El nombre `[id]` de la carpeta define la propiedad que Next.js entrega en `params`.
type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  // La maqueta muestra el identificador de la URL. La consulta de la solicitud está pendiente.
  const { id } = await params;
  // `SolicitudDetallePage` recibe el identificador como prop para mostrarlo en la maqueta.
  return <SolicitudDetallePage id={id} />;
}
