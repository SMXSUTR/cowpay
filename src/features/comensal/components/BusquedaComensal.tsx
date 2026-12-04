"use client";

// Mantiene un solo texto de búsqueda para los campos de escritorio y móvil y el catálogo de la cuenta.
import { Search } from "lucide-react";
import { createContext, useContext, useState, type ReactNode, type SubmitEvent } from "react";
import styles from "../styles/InicioComensalPage.module.css";

const ContextoBusqueda = createContext<{
  busqueda: string;
  setBusqueda: (valor: string) => void;
} | null>(null);

export function BusquedaComensal({ children }: { children: ReactNode }) {
  // El marco de la cuenta monta esta pieza una vez y le entrega la barra y la página como children, su contenido interno. Ahí comparten la búsqueda.
  const [busqueda, setBusqueda] = useState("");

  return (
    <ContextoBusqueda.Provider value={{ busqueda, setBusqueda }}>
      {children}
    </ContextoBusqueda.Provider>
  );
}

export function useBusquedaComensal() {
  const contexto = useContext(ContextoBusqueda);

  // El error indica que se usó el buscador fuera del layout que provee el texto y su función de cambio.
  if (!contexto) {
    throw new Error("La búsqueda debe estar dentro del área de Comensal.");
  }

  return contexto;
}

export function BuscadorComensal({ className }: { className: string }) {
  const { busqueda, setBusqueda } = useBusquedaComensal();

  function irAResultados(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    // Los resultados ya cambian al escribir. Enviar el formulario solo lleva al catálogo en la misma página.
    document.getElementById("cerca-de-ti")?.scrollIntoView({ block: "start" });
  }

  return (
    <form role="search" className={`${styles.buscador} ${className}`} onSubmit={irAResultados}>
      <Search size={17} aria-hidden="true" />
      {/* Al escribir, onChange actualiza el texto compartido. value lo muestra en ambos campos cuando se cambia el ancho de la pantalla. */}
      <input
        type="search"
        aria-label="Buscar por nombre de restaurante, cocina o plato"
        placeholder="Buscar restaurante o plato"
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
      />
    </form>
  );
}
