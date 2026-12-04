import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./../../generated/prisma/client";

// Prepara el cliente que permite al servidor consultar PostgreSQL.
function crearClientePrisma() {
  // DATABASE_URL indica a qué servidor y base de PostgreSQL conectarse.
  // Next.js carga esta variable de .env en el servidor.
  const direccion = process.env.DATABASE_URL;

  if (!direccion) {
    throw new Error("Falta DATABASE_URL en el archivo .env");
  }

  // PrismaPg comunica Prisma con PostgreSQL. El cliente generado da acceso
  // a los modelos de schema.prisma, por ejemplo prisma.comensal.
  const adapter = new PrismaPg({ connectionString: direccion });
  return new PrismaClient({ adapter });
}

// En desarrollo conserva el cliente entre recargas para no abrir muchas conexiones a la base.
const globalParaPrisma = globalThis as {
  prisma?: ReturnType<typeof crearClientePrisma>;
};

// ??= crea el cliente una vez si todavía no hay uno. Los servicios importan esta misma instancia.
export const prisma = (globalParaPrisma.prisma ??= crearClientePrisma());

if (process.env.NODE_ENV !== "production") {
  globalParaPrisma.prisma = prisma;
}
