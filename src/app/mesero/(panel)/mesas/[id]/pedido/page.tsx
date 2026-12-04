import { PedidoMesaPage } from "../../../../../../features/mesero/pages/PedidoMesaPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

// El identificador de la URL indica para qué mesa se abrirá el registro.
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  // params es una promesa. El id resuelto se pasa a PedidoMesaPage para abrir el registro del pedido.
  return <PedidoMesaPage id={id} />;
}
