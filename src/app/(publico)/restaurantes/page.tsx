// Ruta pública reservada para el buscador y los filtros del directorio de restaurantes.
import { RestaurantesPage } from "../../../features/publico/pages/RestaurantesPage";

export default function Page() {
  // El catálogo de comensal enlaza aquí para ver el futuro directorio. RestaurantesPage solo muestra la descripción de la vista pendiente.
  return <RestaurantesPage />;
}
