// Página pública abierta desde el enlace de recuperación. Entrega a la pantalla el token de la URL si la solicitud llega sin error.
import { RestablecerPage } from "../../../features/comensal/pages/RestablecerPage";

// Evita que el enlace se indexe o que la URL con el token viaje como referencia al abrir otro sitio.
export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type PageProps = {
  searchParams: Promise<{ token?: string | string[]; error?: string | string[] }>;
};

export default async function Page({ searchParams }: PageProps) {
  const parametros = await searchParams;
  // Si el retorno trae un error o repite token en la URL, RestablecerPage recibe undefined y ofrece pedir otro enlace.
  const token = !parametros.error && typeof parametros.token === "string"
    ? parametros.token
    : undefined;

  return <RestablecerPage token={token} />;
}
