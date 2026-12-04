import { RestaurantesPage } from "../../../../features/superadmin/pages/RestaurantesPage";
import { requerirSesionSuperadmin } from "../../../../server/auth/superadmin";
import { prisma } from "../../../../server/db/prisma";

export default async function Page({ searchParams }: {
  searchParams: Promise<{ q?: string | string[]; estado?: string | string[] }>;
}) {
  await requerirSesionSuperadmin();

  const { q, estado: filtro } = await searchParams;
  // Los filtros vienen del formulario GET. Se acepta una sola búsqueda de hasta 120 caracteres y los estados permitidos.
  const busqueda = typeof q === "string" ? q.trim().slice(0, 120) : "";
  const estado = filtro === "ACTIVO" || filtro === "INACTIVO" ? filtro : undefined;
  // Se escapan los comodines de LIKE para que la búsqueda por nombre o NIT trate esos caracteres como texto literal.
  const texto = busqueda.replace(/[\\%_]/g, "\\$&");
  const restaurantes = await prisma.restaurante.findMany({
    where: {
      estado,
      OR: texto ? [
        { nombre: { contains: texto, mode: "insensitive" } },
        { nit: { contains: texto, mode: "insensitive" } },
      ] : undefined,
    },
    select: { id: true, nombre: true, nit: true, estado: true },
    orderBy: [{ nombre: "asc" }, { id: "asc" }],
  });

  // La vista recibe resultados filtrados. `busqueda` y `estado` también mantienen visible la selección al recargar la página.
  return <RestaurantesPage restaurantes={restaurantes} busqueda={busqueda} estado={estado} />;
}
