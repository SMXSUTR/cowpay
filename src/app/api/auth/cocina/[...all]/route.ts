import { toNextJsHandler } from "better-auth/next-js";
import { authCocina } from "../../../../../server/auth/cocina";

// Ruta /api/auth/cocina/*: aquí Better Auth atiende el inicio y el cierre de sesión de cocina.
// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de cocina.
// Por ejemplo, POST /api/auth/cocina/sign-in/email recibe los datos del login.
// toNextJsHandler conecta esa petición con la configuración de Better Auth de este cargo.
export const { GET, POST } = toNextJsHandler(authCocina);
