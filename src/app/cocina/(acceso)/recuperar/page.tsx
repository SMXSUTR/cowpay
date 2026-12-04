import { RecuperarPage } from "../../../../features/cocina/pages/RecuperarPage";

// /cocina/recuperar: lee de la URL si la solicitud ya se envió (?enviada=1)
// o si hubo un error (?error=...) y se lo pasa a la página.
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ enviada?: string; error?: string }>;
}) {
  const { enviada, error } = await searchParams;
  // RecuperarPage usa enviada para alternar entre el formulario y la confirmación.
  return <RecuperarPage enviada={enviada === "1"} error={error} />;
}
