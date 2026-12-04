"use client";

// Filtra en el navegador el catálogo de ejemplo por restaurante, cocina o plato. Las distancias ya vienen en los datos.
import { ArrowRight, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { restaurantesDemo } from "../datosInicioComensal";
import { useBusquedaComensal } from "./BusquedaComensal";
import styles from "../styles/InicioComensalPage.module.css";

function normalizar(texto: string) {
  // La búsqueda ignora las mayúsculas, los espacios de los extremos y acentos como el de «clásica».
  return texto.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function RestaurantesCercanos() {
  const { busqueda } = useBusquedaComensal();
  // Este estado solo controla cuántas tarjetas se ven en móvil; el término buscado vive en BusquedaComensal.
  const [mostrarTodos, setMostrarTodos] = useState(false);
  const texto = normalizar(busqueda);
  // El filtro compara la búsqueda contra un texto que reúne nombre, cocina y plato de cada ejemplo.
  const resultados = restaurantesDemo.filter(({ nombre, cocina, plato }) =>
    normalizar(`${nombre} ${cocina} ${plato}`).includes(texto),
  );
  // La lista móvil parte de tres tarjetas; al buscar se muestran todas las coincidencias.
  const clasesLista = !texto && !mostrarTodos
    ? `${styles.restaurantes} ${styles.listaReducida}`
    : styles.restaurantes;

  return (
    <section id="cerca-de-ti" className={styles.catalogo} aria-labelledby="titulo-catalogo">
      <div className={styles.encabezadoCatalogo}>
        <div className={styles.tituloCatalogo}>
          <h2 id="titulo-catalogo">Cerca de ti</h2>
          <span>Datos de ejemplo</span>
        </div>
        <Link href="/restaurantes" className={styles.verCatalogo}>
          Ver todos <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className={styles.verTodos}
          aria-expanded={mostrarTodos}
          aria-controls="restaurantes-cercanos"
          hidden={Boolean(texto)}
          onClick={() => setMostrarTodos(!mostrarTodos)}
        >
          {mostrarTodos ? "Ver menos" : "Ver todos"}
        </button>
      </div>

      {resultados.length === 0 && (
        <p className={styles.sinResultados} role="status">No encontramos resultados para tu búsqueda.</p>
      )}

      <ul id="restaurantes-cercanos" className={clasesLista}>
        {resultados.map(({ nombre, cocina, imagen, distancia, google, cowpay, horario, cierre }) => (
          <li key={nombre} className={styles.restaurante}>
            <div className={styles.fotoRestaurante}>
              {/* fill hace que la foto llene su caja; sizes indica el ancho que tendrá en pantalla para que Next.js elija qué tamaño descargar. */}
              <Image
                src={imagen}
                alt=""
                fill
                sizes="(max-width: 750px) 64px, (max-width: 960px) and (max-height: 500px) and (orientation: landscape) 64px, (max-width: 1050px) 28vw, 280px"
              />
            </div>
            <div className={styles.datosRestaurante}>
              <div className={styles.nombreRestaurante}>
                <h3>{nombre}</h3>
                {horario && <span className={cierre ? styles.cierre : styles.abierto}>{horario}</span>}
              </div>
              <p>
                <span>{cocina}</span>
                <span><MapPin size={13} aria-hidden="true" /> {distancia}</span>
              </p>
              <div className={styles.valoraciones}>
                <span>Google {google} <Star size={12} fill="currentColor" aria-hidden="true" /></span>
                <span>CowPay {cowpay} <Star size={12} fill="currentColor" aria-hidden="true" /></span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
