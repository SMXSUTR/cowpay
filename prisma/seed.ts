import "dotenv/config";
import { authSuperAdmin } from "../src/server/auth/superadmin";
import { prisma } from "../src/server/db/prisma";

// Crea la primera cuenta interna con Better Auth, que se encarga de guardar la clave como hash.
try {
  const email = process.env.SUPERADMIN_EMAIL;
  const password = process.env.SUPERADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Falta SUPERADMIN_EMAIL o SUPERADMIN_PASSWORD en el archivo .env",
    );
  }

  // count consulta cuántos registros hay. Si ya existe uno, la inicialización se salta.
  if ((await prisma.superAdmin.count()) > 0) {
    console.log("Ya existe una cuenta de SuperAdmin.");
  } else {
    await authSuperAdmin.api.signUpEmail({
      body: { name: "Oscar Rojas", email, password },
    });

    console.log("Cuenta inicial de SuperAdmin creada.");
  }
} finally {
  await prisma.$disconnect();
}
