import { toNextJsHandler } from "better-auth/next-js";
import { authComensal } from "../../../../../server/auth/comensal";

// [...all] recibe cualquier subruta de /api/auth/comensal, por ejemplo sign-in/email.
// Next.js llama a POST cuando llega el formulario. Better Auth decide qué
// operación corresponde y devuelve la respuesta HTTP, incluida la cookie al entrar.
// GET y POST son nombres que Next.js reconoce para atender esos dos tipos de petición.
export const { GET, POST } = toNextJsHandler(authComensal);
