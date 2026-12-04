import "dotenv/config";
import { readFile } from "node:fs/promises";
import { authSuperAdmin } from "../src/server/auth/superadmin";
import { prisma } from "../src/server/db/prisma";

type NuevoSuperAdmin = {
  name: string;
  email: string;
  password: string;
};

// Carga cuentas internas desde un archivo local. Si ya existen, conserva sus credenciales.
try {
  const archivo = await readFile(".env.superadmins.json", "utf8");
  const cuentas: NuevoSuperAdmin[] = JSON.parse(archivo);

  // Lee cada persona del JSON y busca su correo normalizado antes de crearla.
  for (const cuenta of cuentas) {
    const email = cuenta.email.trim().toLowerCase();
    const existente = await prisma.superAdmin.findUnique({
      where: { email },
    });

    if (existente) {
      console.log(`Ya existe la cuenta de ${cuenta.name}.`);
      continue;
    }

    // La API interna crea el usuario y su credencial igual que en seed.ts.
    await authSuperAdmin.api.signUpEmail({
      body: { name: cuenta.name, email, password: cuenta.password },
    });

    console.log(`Cuenta creada para ${cuenta.name}.`);
  }
} finally {
  await prisma.$disconnect();
}
