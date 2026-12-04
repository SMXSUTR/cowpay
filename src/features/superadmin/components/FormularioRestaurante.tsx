import Link from "next/link";
import styles from "../styles/RestaurantesPage.module.css";

type FormularioRestauranteProps = {
  guardar: (datos: FormData) => Promise<void>;
  faltanCampos: boolean;
  restaurante?: { nombre: string; nit: string };
};

// La misma vista sirve para alta y edición. La ruta entrega la acción del servidor y los datos iniciales.
export function FormularioRestaurante({ guardar, faltanCampos, restaurante }: FormularioRestauranteProps) {
  // `action={guardar}` envía nombre y NIT al servidor. `defaultValue` carga los datos existentes en la ficha de edición.
  return (
    <form action={guardar} className={`${styles.tarjeta} ${styles.panel}`}>
      <fieldset className={styles.grupo}>
        <legend>Datos del negocio</legend>
        <div className={styles.campos}>
          <label className={styles.campo}>
            Nombre comercial
            <input
              name="nombre"
              defaultValue={restaurante?.nombre}
              placeholder={restaurante ? undefined : "Ej. Arepique"}
              required
            />
          </label>
          <label className={styles.campo}>
            NIT
            <input
              name="nit"
              defaultValue={restaurante?.nit}
              placeholder={restaurante ? undefined : "Ej. 900123456-7"}
              required
            />
          </label>
        </div>
      </fieldset>

      {/* La ruta activa esta alerta cuando la validación del servidor devuelve el error de campos incompletos. */}
      {faltanCampos && <p className={styles.error} role="alert">Completa el nombre y el NIT.</p>}

      <footer className={styles.acciones}>
        {!restaurante && <Link href="/superadmin/restaurantes" className={styles.secundario}>Cancelar</Link>}
        <button type="submit" className={styles.primario}>
          {restaurante ? "Guardar datos del negocio" : "Crear restaurante"}
        </button>
      </footer>
    </form>
  );
}
