import { toNextJsHandler } from "better-auth/next-js";
import { authAdmin } from "../../../../../server/auth/admin";

// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de admin.
// Por ejemplo, POST /api/auth/admin/sign-in/email recibe los datos del login.
// toNextJsHandler conecta esa petición con la configuración de Better Auth de este cargo.
export const { GET, POST } = toNextJsHandler(authAdmin);
