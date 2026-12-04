"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { LoaderCircle } from "lucide-react";

export function BotonPersonal({ children, className, etiqueta }: {
  children: ReactNode; className?: string; etiqueta?: string;
}) {
  // El estado del formulario padre deshabilita el envío mientras se ejecuta la acción del servidor.
  const { pending } = useFormStatus();
  // `children` es el contenido habitual del botón. Con `etiqueta`, el indicador de espera puede ser solo un icono porque el botón conserva su nombre accesible.
  return (
    <button className={className} type="submit" disabled={pending} aria-busy={pending}
      aria-label={etiqueta} title={etiqueta}>
      {pending ? (etiqueta ? <LoaderCircle size={16} aria-hidden="true" /> : "Procesando…") : children}
    </button>
  );
}
