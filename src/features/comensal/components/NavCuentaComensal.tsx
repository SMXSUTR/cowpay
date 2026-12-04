"use client";

// Navegación de la cuenta privada. Recibe el nombre real, muestra el buscador solo en el inicio y ofrece avisos y amigos de muestra.
import { Bell, ChevronDown, Compass, Heart, House, ReceiptText, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BotonCerrarSesion } from "./BotonCerrarSesion";
import { BuscadorComensal } from "./BusquedaComensal";
import styles from "../styles/InicioComensalPage.module.css";

const enlaces = [
  { href: "/comensal", texto: "Inicio", Icono: House },
  { href: "/comensal#cerca-de-ti", texto: "Explorar", Icono: Compass, soloEscritorio: true },
  { href: "/comensal/favoritos", texto: "Favoritos", Icono: Heart },
  { href: "/comensal/historial", texto: "Historial", Icono: ReceiptText },
];

export function NavCuentaComensal({ nombre }: { nombre: string }) {
  // usePathname lee la ruta actual para señalar el enlace activo y mostrar el buscador solo en /comensal.
  const ruta = usePathname();
  // Las dos primeras palabras del nombre aportan las iniciales del perfil.
  const partes = nombre.trim().split(/\s+/);
  const iniciales = partes.slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();

  return (
    <header className={styles.header}>
      <div className={styles.barra}>
        <Link href="/comensal" className={styles.marca}>
          <Image src="/media/compartido/logo-cowpay-removebg.png" alt="CowPay" width={953} height={262} />
        </Link>
        <nav className={styles.nav} aria-label="Cuenta de Comensal">
          {enlaces.map(({ href, texto, Icono, soloEscritorio }) => (
            <Link
              key={href}
              href={href}
              className={soloEscritorio ? styles.soloEscritorio : undefined}
              aria-current={ruta === href ? "page" : undefined}
            >
              <Icono size={20} aria-hidden="true" />
              {texto}
            </Link>
          ))}
          {/* Los paneles usan el mismo atributo name en details para que solo quede uno abierto a la vez. */}
          <details className={styles.amigos} name="panel-comensal">
            <summary>Amigos</summary>
            <div className={styles.menuCuenta}><p>La lista de amigos estará disponible cuando se conecte esta función.</p></div>
          </details>
          <Link href="/comensal/ajustes" className={styles.perfilMovil} aria-current={ruta === "/comensal/ajustes" ? "page" : undefined}>
            <UserRound size={20} aria-hidden="true" /> Perfil
          </Link>
        </nav>
        <div className={styles.herramientas}>
          {ruta === "/comensal" && <BuscadorComensal className={styles.buscadorBarra} />}
          <details className={styles.notificaciones} name="panel-comensal">
            <summary aria-label="Notificaciones"><Bell size={19} aria-hidden="true" /></summary>
            <div className={styles.menuCuenta}>
              <strong>Notificaciones</strong>
              <p>Aquí aparecerán tus avisos.</p>
            </div>
          </details>
          <details className={styles.perfil} name="panel-comensal">
            <summary aria-label="Menú de perfil">
              <span className={styles.iniciales} aria-hidden="true">{iniciales || "C"}</span>
              <span className={styles.nombrePerfil}>{partes[0] || "Perfil"}</span>
              <ChevronDown size={13} aria-hidden="true" />
            </summary>
            <div className={styles.menuCuenta}>
              <Link href="/comensal/ajustes">Mi perfil</Link>
              <Link href="/comensal/resenas">Mis reseñas</Link>
              {/* El botón abre un formulario que llama a la acción de servidor encargada de cerrar la sesión. */}
              <BotonCerrarSesion />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
