// Ruta de la ficha pública. Pasa a la pantalla el slug, el identificador legible del restaurante en la URL.
import { RestaurantePage } from "../../../../features/publico/pages/RestaurantePage";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  // Next.js resuelve [slug] desde la URL. RestaurantePage usa ese valor para mostrar qué ficha se abrió.
  const { slug } = await params;
  return <RestaurantePage slug={slug} />;
}
