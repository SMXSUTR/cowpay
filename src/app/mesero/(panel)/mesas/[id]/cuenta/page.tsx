import { CuentaMesaPage } from "../../../../../../features/mesero/pages/CuentaMesaPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

// La pantalla recibe el identificador de la mesa que figura en la URL.
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  // params es una promesa. El id resuelto se pasa a CuentaMesaPage para abrir la cuenta.
  return <CuentaMesaPage id={id} />;
}
