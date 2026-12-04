import { RestablecerPage } from "../../../features/superadmin/pages/RestablecerPage";

// no-referrer evita enviar la URL con el token como referencia al seguir un enlace.
export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

// Como `searchParams` también puede traer arreglos, el tipo contempla parámetros repetidos en la URL.
type PageProps = {
  searchParams: Promise<{
    token?: string | string[];
    error?: string | string[];
  }>;
};

export default async function Page({ searchParams }: PageProps) {
  // La pantalla recibe un único token si Better Auth volvió sin un error en la URL.
  const { token, error } = await searchParams;

  // Se pasa `undefined` cuando falta un token utilizable, para que la vista muestre la opción de pedir otro enlace.
  return <RestablecerPage token={!error && typeof token === "string" ? token : undefined} />;
}
