import { MenuPage } from "../../../../features/admin/pages/MenuPage";

// La ruta monta el prototipo de menú dentro del panel privado del restaurante.
export default function Page() {
  // `MenuPage` se encarga de la interfaz. La ruta conecta esa vista de `features/admin` con /admin/menu.
  return <MenuPage />;
}
