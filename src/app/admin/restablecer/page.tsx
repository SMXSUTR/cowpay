import { RestablecerPage } from "../../../features/admin/pages/RecuperarPage";

// El token llega en la URL. no-referrer evita que esa URL se envíe al seguir un enlace.
export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

// Next.js entrega `searchParams` como promesa. Se admite el tipo arreglo para detectar parámetros repetidos.
type PageProps = {
  searchParams: Promise<{ token?: string | string[]; error?: string | string[] }>;
};

export default async function Page({ searchParams }: PageProps) {
  // Solo se pasa al formulario un token único cuando el servidor de autenticación no indicó un error.
  const { token, error } = await searchParams;
  // Con `undefined`, `RestablecerPage` ofrece solicitar otro enlace y oculta el formulario de contraseña.
  return <RestablecerPage token={!error && typeof token === "string" ? token : undefined} />;
}
