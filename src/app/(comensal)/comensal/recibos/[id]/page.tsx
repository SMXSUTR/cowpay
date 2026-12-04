// Ruta privada de detalle de recibo. La pantalla provisional muestra el identificador de la URL.
import { ReciboDetallePage } from "../../../../../features/comensal/pages/ReciboDetallePage";
import { requerirSesionComensal } from "../../../../../server/auth/comensal";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  await requerirSesionComensal();
  // Next.js resuelve [id] a partir de la URL después de comprobar la sesión. ReciboDetallePage recibe ese texto tal como llega.
  const { id } = await params;
  return <ReciboDetallePage id={id} />;
}
