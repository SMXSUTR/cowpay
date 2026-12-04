import Link from "next/link";
import { cargosPersonal, esCargoPersonal } from "../../../features/personal/cargos";
import { completarRestablecimientoPersonal } from "../../../server/auth/recuperacion-personal-actions";
import styles from "../../../features/mesero/styles/RecuperarPage.module.css";

// Evita exponer la URL con el token a sitios externos mediante el encabezado Referer.
export const metadata = { robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({
  // Next.js entrega los valores de la URL. Por ejemplo, ?estado=listo&cargo=CAJA.
  searchParams,
}: {
  searchParams: Promise<{ token?: string; estado?: string; cargo?: string }>;
}) {
  const { token, estado, cargo } = await searchParams;
  // La pantalla revisa el formato. La acción confirma vigencia y uso del enlace en la base.
  const valido = typeof token === "string" && /^[A-Za-z0-9_-]{43}$/.test(token);
  // El cargo se valida antes de usarlo para armar el enlace de regreso.
  const ruta = esCargoPersonal(cargo) ? `${cargosPersonal[cargo].ruta}/login` : "/login";

  return (
    <main className={styles.page}>
      {/* bind fija el token como primer argumento. Al enviar, Next pasa FormData como segundo argumento. */}
      {valido ? (
        <form className={styles.contenedor} action={completarRestablecimientoPersonal.bind(null, token)}>
          <h1 className={styles.formularios}>Elige una contraseña nueva</h1>
          <p className={styles.formularios}>Usa entre 8 y 128 caracteres.</p>
          {estado === "clave" && <p className={styles.errorRestablecer} role="alert">Revisa la longitud y confirma la misma contraseña.</p>}
          {estado === "error" && <p className={styles.errorRestablecer} role="alert">No se pudo cambiar la contraseña. Inténtalo de nuevo.</p>}
          <label className={styles.formularios} htmlFor="nueva-clave">Contraseña nueva</label>
          <div className={styles.contenedorFormulario}>
            <input className={styles.formularios} id="nueva-clave" name="clave" type="password" autoComplete="new-password"
              minLength={8} maxLength={128} required />
          </div>
          <label className={styles.formularios} htmlFor="confirmacion">Confirmar contraseña</label>
          <div className={styles.contenedorFormulario}>
            <input className={styles.formularios} id="confirmacion" name="confirmacion" type="password" autoComplete="new-password"
              minLength={8} maxLength={128} required />
          </div>
          <button className={styles.boton} type="submit">Guardar contraseña</button>
        </form>
      ) : (
        <section className={styles.contenedor}>
          <h1 className={styles.formularios}>{estado === "listo" ? "Contraseña actualizada" : "Enlace no disponible"}</h1>
          <p className={styles.formularios}>{estado === "listo" ? "Ya puedes iniciar sesión con tu nueva contraseña." : "El enlace no es válido o venció. Solicita un nuevo enlace a tu administrador."}</p>
          <Link className={styles.formularios} href={ruta}>{estado === "listo" ? "Iniciar sesión" : "Volver a CowPay"}</Link>
        </section>
      )}
    </main>
  );
}
