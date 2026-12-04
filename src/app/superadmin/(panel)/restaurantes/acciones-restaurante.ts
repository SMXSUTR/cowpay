"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requerirSesionSuperadmin } from "../../../../server/auth/superadmin";
import { prisma } from "../../../../server/db/prisma";

const listado = "/superadmin/restaurantes";

function leerRestaurante(datos: FormData) {
  const nombre = datos.get("nombre");
  const nit = datos.get("nit");
  if (typeof nombre !== "string" || typeof nit !== "string") return null;

  // La validación también rechaza valores que tenían solo espacios, aunque el navegador enviara ambos campos.
  const datosLimpios = { nombre: nombre.trim(), nit: nit.trim() };
  return datosLimpios.nombre && datosLimpios.nit ? datosLimpios : null;
}

// Tras guardar con Prisma, se actualizan el listado y la ficha y se devuelve el resultado por la URL.
function volverAFicha(id: string, resultado: string) {
  const ficha = `${listado}/${id}`;
  revalidatePath(listado);
  revalidatePath(ficha);
  redirect(`${ficha}?resultado=${resultado}`);
}

export async function crearRestaurante(datos: FormData) {
  await requerirSesionSuperadmin();
  const restaurante = leerRestaurante(datos);
  if (!restaurante) redirect(`${listado}/nuevo?error=campos`);

  // `FormularioRestaurante` envía nombre y NIT. Prisma devuelve el ID que usa la redirección hacia la ficha creada.
  const { id } = await prisma.restaurante.create({
    data: restaurante,
    select: { id: true },
  });
  volverAFicha(id, "creado");
}

export async function editarRestaurante(id: string, datos: FormData) {
  await requerirSesionSuperadmin();
  const restaurante = leerRestaurante(datos);
  if (!restaurante) redirect(`${listado}/${id}?error=campos`);

  // El ID lo vincula la ruta de detalle con `bind`. El formulario aporta solamente los datos del negocio.
  await prisma.restaurante.update({ where: { id }, data: restaurante });
  volverAFicha(id, "guardado");
}

// La baja cambia el estado del registro para conservar el restaurante en el catálogo.
export async function cambiarEstadoRestaurante(id: string, datos: FormData) {
  await requerirSesionSuperadmin();
  const estado = datos.get("estado");
  if (estado !== "ACTIVO" && estado !== "INACTIVO") redirect(`${listado}/${id}`);

  await prisma.restaurante.update({ where: { id }, data: { estado } });
  volverAFicha(id, estado === "ACTIVO" ? "reactivado" : "inactivado");
}
