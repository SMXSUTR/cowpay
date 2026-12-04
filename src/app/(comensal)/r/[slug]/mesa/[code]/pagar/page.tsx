// Ruta de pago de demostración. Pasa el restaurante y la mesa a la pantalla de selección de método.
import { PagarMesaPage } from "../../../../../../../features/comensal/pages/PagarMesaPage";

type PageProps = {
  params: Promise<{ slug: string; code: string }>;
};

export default async function Page({ params }: PageProps) {
  // PagarMesaPage conserva el contexto de mesa. Los parámetros no incluyen importe ni medio de pago.
  const { slug, code } = await params;
  return <PagarMesaPage slug={slug} code={code} />;
}
