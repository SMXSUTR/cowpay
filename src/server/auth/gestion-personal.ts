import { createHash, randomBytes, randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import type { CargoPersonal } from "../../features/personal/cargos";
import type { Prisma } from "../../generated/prisma/client";
import { prisma } from "../db/prisma";

type Cuenta = {
  id: string; name: string; email: string; activo: boolean; restauranteId: string;
  telefono: string | null; image: string | null; emailVerified: boolean; createdAt: Date;
};
// Para ubicar una cuenta hacen falta el cargo, su ID y el restaurante de la sesión.
type Identidad = Pick<Cuenta, "restauranteId"> & { cargo: CargoPersonal; id: string };
type Filtro = Partial<Pick<Cuenta, "id" | "email" | "activo" | "restauranteId">>;
type DatosEditables = Pick<Cuenta, "name" | "email"> & { image?: string | null };
type Credencial = { accountId: string; providerId: string };
const camposCuenta = {
  id: true, name: true, email: true, activo: true, restauranteId: true,
  telefono: true, image: true, emailVerified: true, createdAt: true,
} as const;
const camposLista = { id: true, name: true, email: true, activo: true, image: true } as const;

type CuentasDelCargo = {
  findFirst(args: { where: Filtro; select: typeof camposCuenta }): Promise<Cuenta | null>;
  findMany(args: { where: Filtro; select: typeof camposLista }): Promise<Pick<Cuenta, keyof typeof camposLista>[]>;
  updateMany(args: { where: Filtro; data: { activo?: boolean; updatedAt: Date } }): Promise<{ count: number }>;
  update(args: {
    where: { id: string; restauranteId: string; accounts?: { some: Credencial } };
    data: Partial<DatosEditables> & {
      emailVerified?: boolean;
      sessions?: { deleteMany: Record<string, never> };
      accounts?: { deleteMany: Record<string, never> } |
        { updateMany: { where: Credencial; data: { password: string; updatedAt: Date } } };
      updatedAt: Date;
    };
    select: { email: true };
  }): Promise<{ email: string }>;
  create(args: {
    data: Cuenta & { updatedAt: Date; accounts: { create: Credencial & { id: string; password: string; createdAt: Date; updatedAt: Date } } };
    select: { id: true };
  }): Promise<{ id: string }>;
  deleteMany(args: { where: Filtro }): Promise<{ count: number }>;
};

// Cada cargo vive en una tabla. Los tipos de arriba describen las operaciones comunes.
function cuentasDelCargo(db: Prisma.TransactionClient, cargo: CargoPersonal): CuentasDelCargo {
  switch (cargo) {
    case "MESERO": return db.mesero;
    case "COCINA": return db.cocina;
    case "CAJA": return db.cajero;
  }
}

export async function listarPersonal(restauranteId: string) {
  const cargos = ["MESERO", "COCINA", "CAJA"] as const;
  // Consulta los tres modelos en paralelo, agrega el cargo y luego une las listas.
  const cuentas = await Promise.all(cargos.map(async (cargo) => {
    const filas = await cuentasDelCargo(prisma, cargo).findMany({
      where: { restauranteId }, select: camposLista,
    });
    return filas.map((cuenta) => ({ ...cuenta, cargo }));
  }));
  return cuentas.flat().sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export function solicitudesDePersonal(restauranteId: string) {
  return prisma.solicitudClavePersonal.findMany({
    where: { restauranteId },
    orderBy: { solicitadaEn: "desc" },
    select: { cargo: true, cuentaId: true, solicitadaEn: true, venceEn: true },
  });
}

export async function cuentaPersonalActiva(cargo: CargoPersonal, id: string) {
  return Boolean(await cuentasDelCargo(prisma, cargo).findFirst({
    where: { id, activo: true }, select: camposCuenta,
  }));
}

export async function administrarCuentaPersonal({ cargo, id, restauranteId }: Identidad, operacion: "activar" | "inactivar" | "eliminar") {
  return prisma.$transaction(async (tx) => {
    const cuentas = cuentasDelCargo(tx, cargo);
    const where = { id, restauranteId };
    const updatedAt = new Date();
    // Actualiza la cuenta del restaurante antes de tocar sesiones y solicitudes en la misma transacción.
    const cambio = await cuentas.updateMany({ where, data: { activo: operacion === "activar", updatedAt } });
    if (!cambio.count) return false;
    if (operacion === "activar") return true;

    // Al desactivar se cierran sesiones. Eliminar quita además las credenciales.
    await cuentas.update({
      where, select: { email: true },
      data: {
        updatedAt, sessions: { deleteMany: {} },
        ...(operacion === "eliminar" && { accounts: { deleteMany: {} } }),
      },
    });
    await tx.solicitudClavePersonal.deleteMany({ where: { cargo, cuentaId: id, restauranteId } });
    if (operacion === "eliminar") await cuentas.deleteMany({ where });
    return true;
  });
}

function credencialesDelCargo(db: Prisma.TransactionClient, cargo: CargoPersonal): {
  findFirst(args: { where: Credencial & { userId: string }; select: { password: true } }): Promise<{ password: string | null } | null>;
} {
  return ({ MESERO: db.credencialMesero, COCINA: db.credencialCocina, CAJA: db.credencialCajero })[cargo];
}

export async function editarCuentaPersonal(
  { cargo, id, restauranteId }: Identidad,
  destino: CargoPersonal,
  datos: DatosEditables,
  clave?: string,
) {
  // La contraseña se guarda como un hash, un valor que sirve para comprobarla al volver a entrar.
  const password = clave ? await hashPassword(clave) : undefined;

  return prisma.$transaction(async (tx) => {
    const cuentas = cuentasDelCargo(tx, cargo);
    const where = { id, restauranteId };
    const updatedAt = new Date();
    if (!(await cuentas.updateMany({ where, data: { updatedAt } })).count) return null;
    const anterior = await cuentas.findFirst({ where, select: camposCuenta });
    if (!anterior) return null;
    const credencial = { accountId: id, providerId: "credential" };
    const cambiaCargo = cargo !== destino;
    const cambiaCorreo = anterior.email !== datos.email;
    // Cambiar correo, cargo o clave obliga al usuario a volver a iniciar sesión.
    const revocar = cambiaCargo || cambiaCorreo || Boolean(password);

    // Cambiar de cargo mueve la cuenta y su credencial entre tablas en la misma transacción.
    if (cambiaCargo) {
      const hash = password ?? (await credencialesDelCargo(tx, cargo).findFirst({
        where: { ...credencial, userId: id }, select: { password: true },
      }))?.password;
      if (!hash) throw new Error("Cuenta de personal sin credencial");
      await cuentasDelCargo(tx, destino).create({
        data: {
          ...anterior, ...datos, image: datos.image === undefined ? anterior.image : datos.image,
          updatedAt,
          emailVerified: !cambiaCorreo && anterior.emailVerified,
          accounts: {
            create: { ...credencial, id: randomUUID(), password: hash, createdAt: updatedAt, updatedAt },
          },
        },
        select: { id: true },
      });
      await cuentas.update({
        where, data: { updatedAt, sessions: { deleteMany: {} }, accounts: { deleteMany: {} } },
        select: { email: true },
      });
      await cuentas.deleteMany({ where });
    } else {
      await cuentas.update({
        where: { ...where, ...(password && { accounts: { some: credencial } }) },
        data: {
          ...datos, updatedAt,
          ...(cambiaCorreo && { emailVerified: false }),
          ...(revocar && { sessions: { deleteMany: {} } }),
          ...(password && { accounts: { updateMany: { where: credencial, data: { password, updatedAt } } } }),
        },
        select: { email: true },
      });
    }

    if (revocar) await tx.solicitudClavePersonal.deleteMany({ where: { cargo, cuentaId: id, restauranteId } });
    return { email: anterior.email, claveCambiada: Boolean(password), sesionesCerradas: revocar };
  });
}

export async function solicitarClavePersonal(cargo: CargoPersonal, email: string) {
  await prisma.$transaction(async (tx) => {
    const cuentas = cuentasDelCargo(tx, cargo);
    const cuenta = await cuentas.findFirst({ where: { email, activo: true }, select: camposCuenta });
    if (!cuenta) return;

    const { id, restauranteId } = cuenta;
    if (!(await cuentas.updateMany({ where: { id, restauranteId, activo: true }, data: { updatedAt: new Date() } })).count) return;

    // La clave compuesta cargo + cuentaId permite una solicitud pendiente por cuenta.
    await tx.solicitudClavePersonal.createMany({
      data: { cargo, cuentaId: id, restauranteId },
      skipDuplicates: true,
    });
  });
}

// Solo el correo lleva el token original. La base busca y compara su hash.
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
const formatoToken = /^[A-Za-z0-9_-]{43}$/;

export async function prepararEnlacePersonal({ cargo, id, restauranteId }: Identidad) {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  const ahora = new Date();
  const venceEn = new Date(ahora.getTime() + 30 * 60_000);

  return prisma.$transaction(async (tx) => {
    const where = { id, restauranteId, activo: true };
    const cuentas = cuentasDelCargo(tx, cargo);
    // Actualizar la fila primero evita que dos aprobaciones cambien la misma cuenta simultáneamente.
    const bloqueo = await cuentas.updateMany({ where, data: { updatedAt: ahora } });
    if (!bloqueo.count) return null;
    // Se genera un enlace solo cuando no hay otro pendiente de vencer.
    const asignacion = await tx.solicitudClavePersonal.updateMany({
      where: { cargo, cuentaId: id, restauranteId, OR: [{ venceEn: null }, { venceEn: { lte: ahora } }] },
      data: { tokenHash, venceEn },
    });
    if (!asignacion.count) return null;
    const cuenta = await cuentas.findFirst({ where, select: camposCuenta });
    return cuenta ? { email: cuenta.email, token } : null;
  });
}

export function retirarEnlacePersonal({ cargo, id, restauranteId }: Identidad, token: string) {
  // Si falla el envío, libera únicamente el enlace de ese intento para que el Admin pueda reintentar.
  return prisma.solicitudClavePersonal.updateMany({
    where: { cargo, cuentaId: id, restauranteId, tokenHash: hashToken(token) },
    data: { tokenHash: null, venceEn: null },
  });
}

export function cancelarSolicitudPersonal({ cargo, id, restauranteId }: Identidad) {
  return prisma.solicitudClavePersonal.deleteMany({ where: { cargo, cuentaId: id, restauranteId } });
}

const enlaceInvalido = new Error("Enlace de personal inválido o vencido");

async function guardarClavePersonal({ cargo, id, restauranteId }: Identidad, clave: string, tokenHash?: string) {
  const password = await hashPassword(clave);

  return prisma.$transaction(async (tx) => {
    const cuentas = cuentasDelCargo(tx, cargo);
    const where = { id, restauranteId, ...(tokenHash && { activo: true }) };
    const updatedAt = new Date();
    if (!(await cuentas.updateMany({ where, data: { updatedAt } })).count) return null;

    // Consumir el enlace dentro de la misma transacción en la que cambia la clave.
    const solicitud = await tx.solicitudClavePersonal.deleteMany({
      where: {
        cargo, cuentaId: id, restauranteId,
        ...(tokenHash && { tokenHash, venceEn: { gt: updatedAt } }),
      },
    });
    // Si el enlace caducó o ya se usó, lanzar el error deshace la transacción.
    if (tokenHash && !solicitud.count) throw enlaceInvalido;

    const credencial = { accountId: id, providerId: "credential" };
    return cuentas.update({
      where: { id, restauranteId, accounts: { some: credencial } },
      data: {
        updatedAt,
        accounts: { updateMany: { where: credencial, data: { password, updatedAt } } },
        sessions: { deleteMany: {} },
      },
      select: { email: true },
    });
  });
}

export async function restablecerClavePersonal(token: string, clave: string) {
  if (!formatoToken.test(token)) return null;
  const tokenHash = hashToken(token);
  // Busca por hash y verifica la hora de vencimiento antes de cambiar la clave.
  const solicitud = await prisma.solicitudClavePersonal.findUnique({ where: { tokenHash } });
  if (!solicitud?.venceEn || solicitud.venceEn <= new Date()) return null;
  const { cargo, cuentaId: id, restauranteId } = solicitud;

  try {
    const cuenta = await guardarClavePersonal({ cargo, id, restauranteId }, clave, tokenHash);
    return cuenta && { ...cuenta, cargo };
  } catch (error) {
    if (error === enlaceInvalido) return null;
    throw error;
  }
}
