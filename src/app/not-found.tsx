import Link from "next/link";

// Next.js muestra esta página al no encontrar la ruta o si una página llama a notFound().
export default function NotFound() {
  return (
    <main>
      <h1>Página no encontrada</h1>
      <p>Esta dirección no existe en Cowpay</p>
      {/* Link permite volver a la portada desde el error de ruta. */}
      <Link href="/">Volver al inicio</Link>
    </main>
  );
}
