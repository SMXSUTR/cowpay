"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "../../../../../generated/prisma/client";
import { authAdmin } from "../../../../../server/auth/admin";
import { leerDatosPersonal } from "../../../../../server/auth/datos-personal";
import { requerirSesionSuperadmin } from "../../../../../server/auth/superadmin";
import { prisma } from "../../../../../server/db/prisma";

// Cada acción vuelve a la sección de administradores con el resultado y, al editar, puede reabrir la cuenta.
function volver(restauranteId: string, resultado: string, editarId?: string): never {
  const ruta = `/superadmin/restaurantes/${restauranteId}`;
  const params = new URLSearchParams({ admin: resultado });
  if (editarId) params.set("editarAdmin", editarId);
  revalidatePath(ruta);
  redirect(`${ruta}?${params}#administradores`);
}

// Se borran las sesiones guardadas y se registra cuándo se revocaron.
function revocarSesiones(ahora: Date) {
  return { sesionesRevocadasEn: ahora, sessions: { deleteMany: {} } };
}

export async function crearAdmin(restauranteId: string, datos: FormData) {
  // Las acciones de los formularios vuelven a comprobar la sesión al recibir la petición, aunque la ficha también esté protegida.
  await requerirSesionSuperadmin();
  const perfil = leerDatosPersonal(datos);
  const password = datos.get("password");
  if (!perfil || typeof password !== "string" || password.length < 8 || password.length > 128) {
    volver(restauranteId, "campos");
  }

  let resultado = "error";
  try {
    const alta = await authAdmin.api.signUpEmail({
      body: { ...perfil, password, restauranteId },
    }).catch(() => null);

    // Better Auth puede responder con un usuario ficticio si ya existe el correo.
    const cuenta = await prisma.admin.findUnique({
      where: { email: perfil.email },
      select: { id: true, restauranteId: true },
    });
    if (cuenta) {
      resultado = cuenta.id === alta?.user.id && cuenta.restauranteId === restauranteId
        ? "creado"
        : "correo-ocupado";
    }
  } catch {
    console.error("No se pudo crear la cuenta de administrador.");
  }
  volver(restauranteId, resultado);
}

export async function editarAdmin(restauranteId: string, id: string, datos: FormData) {
  await requerirSesionSuperadmin();
  const perfil = leerDatosPersonal(datos);
  if (!perfil) volver(restauranteId, "campos", id);

  try {
    await prisma.$transaction(async (tx) => {
      const where = { id, restauranteId };
      // La primera escritura bloquea la cuenta para comparar el correo dentro de la transacción.
      const anterior = await tx.admin.update({
        where,
        data: { name: perfil.name, updatedAt: new Date() },
        select: { email: true },
      });
      // Cambiar solo el nombre conserva las sesiones. Un correo distinto reinicia su verificación y revoca el acceso anterior.
      if (anterior.email === perfil.email) return;

      await tx.admin.update({
        where,
        data: {
          email: perfil.email,
          emailVerified: false,
          ...revocarSesiones(new Date()),
        },
        select: { id: true },
      });
    });
  } catch (error) {
    volver(restauranteId, resultadoError(error), id);
  }
  volver(restauranteId, "editado");
}

// La escritura exige que la cuenta pertenezca al restaurante de la ficha. Al desactivarla se revocan sus sesiones.
export async function cambiarEstadoAdmin(restauranteId: string, id: string, activo: boolean) {
  await requerirSesionSuperadmin();

  try {
    const ahora = new Date();
    await prisma.admin.update({
      where: { id, restauranteId },
      data: {
        activo,
        updatedAt: ahora,
        ...(!activo && revocarSesiones(ahora)),
      },
      select: { id: true },
    });
  } catch (error) {
    volver(restauranteId, resultadoError(error));
  }
  volver(restauranteId, activo ? "reactivado" : "desactivado");
}

function resultadoError(error: unknown) {
  // Los errores de restricción única o registro ausente se convierten en resultados que la interfaz puede mostrar.
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") return "correo-ocupado";
    if (error.code === "P2025") return "cuenta-no-encontrada";
  }
  console.error("No se pudo actualizar la cuenta de administrador.");
  return "error";
}
