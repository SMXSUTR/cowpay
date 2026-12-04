import { notFound } from "next/navigation";
import { RestauranteDetallePage } from "../../../../../features/superadmin/pages/RestauranteDetallePage";
import { Prisma } from "../../../../../generated/prisma/client";
import { requerirSesionSuperadmin } from "../../../../../server/auth/superadmin";
import { prisma } from "../../../../../server/db/prisma";
import { cambiarEstadoRestaurante, editarRestaurante } from "../acciones-restaurante";
import { cambiarEstadoAdmin, crearAdmin, editarAdmin } from "./cuentas-admin";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; resultado?: string; admin?: string; editarAdmin?: string }>;
};

async function obtenerAdministradores(restauranteId: string) {
  // `restauranteId` limita las cuentas que se leen, y `select` limita las columnas enviadas a la vista de administradores.
  const consulta = {
    where: { restauranteId },
    orderBy: [{ name: "asc" }, { email: "asc" }],
  } satisfies Prisma.AdminFindManyArgs;
  const datos = { id: true, name: true, email: true } as const;

  try {
    const cuentas = await prisma.admin.findMany({
      ...consulta,
      select: { ...datos, activo: true, sesionesRevocadasEn: true },
    });
    return { cuentas, gestionDisponible: true };
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2022") {
      throw error;
    }
    // Si faltan columnas de la migración, la ficha todavía puede mostrar las cuentas en modo de consulta.
    const cuentas = await prisma.admin.findMany({ ...consulta, select: datos });
    return { cuentas: cuentas.map((cuenta) => ({ ...cuenta, activo: null })), gestionDisponible: false };
  }
}

export default async function Page({ params, searchParams }: PageProps) {
  await requerirSesionSuperadmin();

  // El segmento `[id]` llega en `params`. Si Prisma no encuentra ese ID, la ficha responde con `notFound`.
  const { id } = await params;

  const restaurante = await prisma.restaurante.findUnique({
    where: { id },
    select: { nombre: true, nit: true, estado: true },
  });

  if (!restaurante) {
    notFound();
  }

  // La carga de administradores y la lectura de resultados de la URL se esperan juntas antes de armar las props.
  const [administradores, { error, resultado, admin, editarAdmin: editarAdminId }] =
    await Promise.all([obtenerAdministradores(id), searchParams]);

  // Las acciones de los formularios quedan asociadas al ID del restaurante que el servidor encontró en Prisma.
  return (
    <RestauranteDetallePage
      restaurante={restaurante}
      guardarCambios={editarRestaurante.bind(null, id)}
      cambiarEstado={cambiarEstadoRestaurante.bind(null, id)}
      faltanCampos={error === "campos"}
      resultadoRestaurante={resultado}
      administradores={{
        ...administradores,
        resultadoAdmin: admin,
        editarAdminId,
        crearAdmin: crearAdmin.bind(null, id),
        editarAdmin: editarAdmin.bind(null, id),
        cambiarEstadoAdmin: cambiarEstadoAdmin.bind(null, id),
      }}
    />
  );
}
