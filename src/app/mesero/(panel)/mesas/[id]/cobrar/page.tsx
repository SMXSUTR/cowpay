import { CobrarMesaPage } from "../../../../../../features/mesero/pages/CobrarMesaPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

// Pasa el identificador de la mesa a la pantalla de cobro simulado.
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  // params es una promesa. El id resuelto se pasa a CobrarMesaPage para mostrar el cobro simulado.
  return <CobrarMesaPage id={id} />;
}
