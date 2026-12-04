import { toNextJsHandler } from "better-auth/next-js";
import { authSuperAdmin } from "../../../../../server/auth/superadmin";

// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de superadmin.
// Por ejemplo, POST /api/auth/superadmin/sign-in/email recibe los datos del login.
// toNextJsHandler conecta esa petición con la configuración de Better Auth de este cargo.
export const { GET, POST } = toNextJsHandler(authSuperAdmin);
// GET -> Inicio session <- Permite conocer eso.
