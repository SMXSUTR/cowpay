import Link from "next/link";

type MesaDetallePage = {
  mesaId: string;
};

// Muestra el identificador de la ruta mientras se integra la consulta de la mesa.
export function MesaDetallePage({ mesaId }: MesaDetallePage) {
  return (
    <main>
      <h1>Detalle de la mesa {mesaId}</h1>
      <p>Responsable: Samuel Correa</p>
      <p>Aquí mostraremos los datos y las acciones de esta mesa.</p>
      {/* El enlace vuelve al listado que sirve MesasPage. */}
      <Link href="/mesero/mesas">Volver al listado de mesas</Link>
    </main>
  );
}
