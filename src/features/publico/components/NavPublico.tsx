"use client";

// Encabezado público. Enlaza las secciones informativas y ofrece acceso al registro y al inicio de sesión.
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import styles from "../styles/PublicoLayout.module.css";

const enlaces = [
  { href: "/#inicio", texto: "Inicio" },
  { href: "/nosotros", texto: "Quiénes somos" },
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/#para-comensales", texto: "Para comensales" },
  { href: "/#para-restaurantes", texto: "Para restaurantes" },
  { href: "/#planes", texto: "Planes" },
  { href: "/#restaurantes", texto: "Restaurantes" },
];

export function NavPublico() {
  const ruta = usePathname();
  // useRef guarda el encabezado real de HTML para que el navegador pueda medirlo después de dibujarlo.
  const encabezado = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const elemento = encabezado.current;
    const layout = elemento?.parentElement;
    if (!elemento || !layout) return;

    // La portada usa esta altura real aunque los enlaces del encabezado pasen a otra fila.
    const medirAltura = () => {
      layout.style.setProperty(
        "--alto-encabezado-real",
        `${elemento.getBoundingClientRect().height}px`,
      );
    };

    medirAltura();
    // ResizeObserver vuelve a medir cuando el encabezado cambia de tamaño y publica el alto para que lo use el CSS de portada.
    const observador = new ResizeObserver(medirAltura);
    observador.observe(elemento);

    // Al retirar el encabezado, se deja de observar su tamaño y se borra la medida anterior.
    return () => {
      observador.disconnect();
      layout.style.removeProperty("--alto-encabezado-real");
    };
  }, []);

  return (
    <header id="inicio" ref={encabezado} className={styles.header}>
      <div className={styles.barra}>
        <a href="/#inicio" className={styles.marca}>
          <Image
            src="/media/publico/logo.png"
            alt="CowPay, inicio"
            width={116}
            height={32}
            className={styles.logo}
          />
        </a>

        <div className={styles.menu}>
          <nav className={styles.nav} aria-label="Navegación pública">
            {/* La lista de arriba se convierte en enlaces. /# apunta a una sección de la portada y usePathname aporta la página activa. */}
            {enlaces.map(({ href, texto }) => (
              <a
                key={href}
                href={href}
                aria-current={
                  ruta === href || (ruta === "/" && href === "/#inicio")
                    ? "page"
                    : undefined
                }
              >
                {texto}
              </a>
            ))}
          </nav>

          <div className={styles.accesos}>
            <Link href="/login">Iniciar sesión</Link>
            <Link href="/registro" className={styles.boton}>
              Crear cuenta gratis
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
