// Inicio de la cuenta. Personaliza el saludo con la sesión y muestra restaurantes, última visita y favoritos de ejemplo.
import { ArrowRight, Camera, ChevronDown, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BuscadorComensal } from "../components/BusquedaComensal";
import { RestaurantesCercanos } from "../components/RestaurantesCercanos";
import { restaurantesDemo } from "../datosInicioComensal";
import styles from "../styles/InicioComensalPage.module.css";

// La actividad lateral toma un restaurante fijo y deriva los favoritos del mismo arreglo que usa el catálogo.
const ultimaVisita = restaurantesDemo[0];
const favoritos = restaurantesDemo.filter((restaurante) => restaurante.favorito);

export function InicioComensalPage({ nombre }: { nombre: string }) {
  // La ruta envía el nombre completo de la sesión; el saludo toma la primera palabra y tiene un texto de respaldo.
  const primerNombre = nombre.trim().split(/\s+/)[0];
  return (
    <main className={styles.page}>
      <header className={styles.titulo}>
        <h1>Hola, {primerNombre || "comensal"}</h1>
        <p>¿Dónde vas a comer hoy?</p>
      </header>

      {/* Este campo y el de NavCuentaComensal leen el mismo contexto; las clases de CSS deciden dónde se muestra cada uno. */}
      <BuscadorComensal className={styles.buscadorMovil} />

      {/* Este panel muestra instrucciones; el escaneo se hace con la aplicación de cámara del teléfono. */}
      <details className={styles.qr}>
        <summary>
          <span className={styles.iconoQr}><Camera size={23} aria-hidden="true" /></span>
          <span className={styles.textoQr}>
            <strong>Escanea el QR de tu mesa</strong>
            <span>Abre la cámara del celular. Pide y paga sin esperar al mesero.</span>
          </span>
          <span className={styles.accionQr}>
            <span>Escanear ahora</span>
            <ChevronDown size={17} aria-hidden="true" />
          </span>
        </summary>
        <p className={styles.ayudaQr}>Abre la cámara del celular, apunta al código de la mesa y toca el enlace que aparezca.</p>
      </details>

      <div className={styles.inicio}>
        {/* RestaurantesCercanos aplica el filtro en el navegador sobre la lista de ejemplo. */}
        <RestaurantesCercanos />

        <aside className={styles.actividad} aria-label="Actividad de tu cuenta">
          <section className={styles.tarjeta} aria-labelledby="titulo-actividad">
            <h2 id="titulo-actividad" className={styles.tituloActividad}>Tu última visita</h2>
            <div className={styles.visitaNombre}>
              <strong>{ultimaVisita.nombre}</strong>
              <span className={styles.abierto}>Pagado</span>
            </div>
            <p>12 de agosto, mesa 4</p>
            <p className={styles.totalVisita}><span>Tu parte</span><strong>$58.300</strong></p>
            <div className={styles.accionesVisita}>
              <Link href="/comensal/recibos/4">Ver recibo</Link>
              <button type="button" disabled>Volver a pedir</button>
            </div>
          </section>

          <section className={`${styles.tarjeta} ${styles.planes}`} aria-labelledby="titulo-planes">
            <h2 id="titulo-planes">¿Tienes un restaurante?</h2>
            <p>Únete a CowPay y deja que tus clientes pidan y paguen desde su celular.</p>
            <Link href="/planes"><ArrowRight size={16} aria-hidden="true" /> Conocer los planes</Link>
          </section>

          <section className={styles.tarjeta} aria-labelledby="titulo-favoritos">
            <div className={styles.cabeceraFavoritos}>
              <h2 id="titulo-favoritos" className={styles.tituloActividad}>Tus favoritos</h2>
              <Link href="/comensal/favoritos">Ver <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
            <ul className={styles.listaFavoritos}>
              {favoritos.map(({ nombre: restaurante, cocina, imagen }) => (
                <li key={restaurante}>
                  <Image src={imagen} alt="" width={44} height={44} />
                  <div><strong>{restaurante}</strong><p>{cocina}</p></div>
                  <Heart size={18} fill="currentColor" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </main>
  );
}
