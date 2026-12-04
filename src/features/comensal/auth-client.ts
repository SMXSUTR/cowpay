// Cliente de Better Auth para la API del comensal. El complemento permite entrar con nombre de usuario.
import { createAuthClient } from "better-auth/react";
import { usernameClient } from "better-auth/client/plugins";

// Las pantallas de acceso comparten esta conexión al servidor. basePath indica a qué dirección se envían las solicitudes de comensal.
export const authComensalClient = createAuthClient({
  // signIn.email usa POST /api/auth/comensal/sign-in/email.
  // El plugin de usuario añade signIn.username para POST /api/auth/comensal/sign-in/username.
  basePath: "/api/auth/comensal",
  // El complemento agrega signIn.username. Así, EntrarPage puede aceptar un nombre de usuario además del correo.
  plugins: [usernameClient({ displayUsername: false })],
});
