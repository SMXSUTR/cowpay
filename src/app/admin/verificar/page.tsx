import { VerificarPage } from "./../../../features/admin/pages/VerificarPage";

// Esta ruta pública sirve como maqueta visual de la verificación del administrador.
export default function Page() {
  // `VerificarPage` solo presenta el contenido visual. La ruta todavía no consulta ni valida códigos.
  return <VerificarPage />;
}
