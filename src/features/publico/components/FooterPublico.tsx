// Pie del sitio público con enlaces a secciones de portada y páginas de empresa y legales.
import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/PublicoLayout.module.css";

// La lista organiza el pie por tema. Cada elemento aporta el título y los enlaces que el componente convierte en menús.
const grupos = [
  {
    titulo: "Producto",
    enlaces: [
      { href: "/#como-funciona", texto: "Cómo funciona" },
      { href: "/#para-comensales", texto: "Para comensales" },
      { href: "/#para-restaurantes", texto: "Para restaurantes" },
      { href: "/#planes", texto: "Planes" },
      { href: "/#restaurantes", texto: "Restaurantes" },
    ],
  },
  {
    titulo: "Empresa",
    enlaces: [
      { href: "/nosotros", texto: "Quiénes somos" },
      { href: "/contacto", texto: "Contacto" },
      { href: "/#preguntas-frecuentes", texto: "Preguntas frecuentes" },
    ],
  },
  {
    titulo: "Legal",
    enlaces: [
      { href: "/legal/terminos", texto: "Términos y condiciones" },
      { href: "/legal/privacidad", texto: "Política de privacidad" },
      { href: "/legal/cookies", texto: "Política de cookies" },
    ],
  },
];

export function FooterPublico() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInterior}>
        <div className={styles.footerGrilla}>
          <div className={styles.footerMarca}>
            <a href="/#inicio" className={styles.marca}>
              <Image
                src="/media/publico/logo.png"
                alt="CowPay, inicio"
                width={160}
                height={44}
                className={styles.logo}
              />
            </a>
            <p>
              La forma más fácil de pedir, dividir la cuenta y pagar en un
              restaurante. Sin filas y sin esperar al mesero.
            </p>
            <Link
              href="/contacto"
              className={styles.iconoContacto}
              aria-label="Contacto CowPay"
            >
              <Mail size={17} aria-hidden="true" />
            </Link>
          </div>

          {/* map repite el bloque por cada grupo. El título se usa también para que el lector de pantalla distinga un menú de otro. */}
          {grupos.map(({ titulo, enlaces }) => (
            <nav key={titulo} className={styles.footerGrupo} aria-label={titulo}>
              <h2>{titulo}</h2>
              <ul>
                {enlaces.map(({ href, texto }) => (
                  <li key={href}>
                    {/* Los enlaces con /# llevan a una sección de la portada; Link abre las páginas independientes. */}
                    {href.startsWith("/#") ? (
                      <a href={href}>{texto}</a>
                    ) : (
                      <Link href={href}>{texto}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className={styles.derechos}>© {new Date().getFullYear()} CowPay</p>
      </div>
    </footer>
  );
}
