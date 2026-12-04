import { CuentaDetallePage } from "../../../../../features/caja/pages/CuentaDetallePage";

// El [id] de la URL (/caja/cuentas/12) llega dentro de params.
type PageProps = {
  params: Promise<{ id: string }>;
};

// /caja/cuentas/[id]: detalle de la cuenta de una mesa.
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  // CuentaDetallePage recibe el identificador como texto y lo muestra en la maqueta.
  return <CuentaDetallePage id={id} />;
}
