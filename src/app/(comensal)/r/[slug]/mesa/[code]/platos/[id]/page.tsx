// Ruta de detalle del plato. El ID del plato es el tercer parámetro de la URL, después del restaurante y la mesa.
import { PlatoDetallePage } from "../../../../../../../../features/comensal/pages/PlatoDetallePage";

type PageProps = {
  params: Promise<{ slug: string; code: string; id: string }>;
};

export default async function Page({ params }: PageProps) {
  // Next.js resuelve los tres segmentos a la vez. PlatoDetallePage usa id para indicar qué plato se abrió.
  const { slug, code, id } = await params;
  return <PlatoDetallePage slug={slug} code={code} id={id} />;
}
