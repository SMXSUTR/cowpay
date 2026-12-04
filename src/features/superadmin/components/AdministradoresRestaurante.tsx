import estilos from "../styles/RestauranteDetallePage.module.css";
import styles from "../styles/RestaurantesPage.module.css";

type CuentaAdmin = {
  id: string;
  name: string;
  email: string;
  activo: boolean | null;
};

export type AdministradoresRestauranteProps = {
  cuentas: CuentaAdmin[];
  gestionDisponible: boolean;
  resultadoAdmin?: string;
  editarAdminId?: string;
  crearAdmin: (datos: FormData) => Promise<void>;
  editarAdmin: (id: string, datos: FormData) => Promise<void>;
  cambiarEstadoAdmin: (id: string, activo: boolean) => Promise<void>;
};

// Los códigos que dejan las acciones en la URL se traducen en confirmaciones o alertas de la ficha.
const confirmacionesAdmin = new Map([
  ["creado", "Administrador creado."],
  ["editado", "Cambios guardados."],
  ["desactivado", "Cuenta desactivada y sesiones cerradas."],
  ["reactivado", "Cuenta reactivada."],
]);

const erroresAdmin = new Map([
  ["campos", "Revisa los campos de la cuenta."],
  ["correo-ocupado", "Ese correo ya está asociado a una cuenta de administrador."],
  ["cuenta-no-encontrada", "La cuenta ya no está disponible en este restaurante."],
  ["error", "No se pudo guardar el cambio. Intenta de nuevo."],
]);

// La ficha puede listar las cuentas en modo de consulta mientras falten las columnas de gestión de Admin.
export function AdministradoresRestaurante({
  cuentas,
  gestionDisponible,
  resultadoAdmin,
  editarAdminId,
  crearAdmin,
  editarAdmin,
  cambiarEstadoAdmin,
}: AdministradoresRestauranteProps) {
  const confirmacionAdmin = confirmacionesAdmin.get(resultadoAdmin ?? "");
  const errorAdmin = erroresAdmin.get(resultadoAdmin ?? "");

  return (
    <section className={`${styles.tarjeta} ${styles.panel}`} id="administradores" aria-labelledby="titulo-administradores">
      <h2 id="titulo-administradores">Administradores del restaurante</h2>
      {confirmacionAdmin && <p role="status" className={styles.confirmacion}>{confirmacionAdmin}</p>}
      {errorAdmin && <p role="alert" className={styles.error}>{errorAdmin}</p>}
      {!gestionDisponible && (
        <p className={styles.aviso}>
          La gestión de cuentas requiere la migración de Admin. Puedes consultar las cuentas existentes.
        </p>
      )}

      {cuentas.length === 0 ? (
        <p className={estilos.textoSecundario}>Este restaurante todavía no tiene administradores.</p>
      ) : (
        <ul className={estilos.cuentas}>
          {cuentas.map((cuenta) => (
            <li key={cuenta.id} className={estilos.cuenta}>
              <div className={estilos.encabezadoCuenta}>
                <div>
                  <h3>{cuenta.name}</h3>
                  <p>{cuenta.email}</p>
                </div>
                {cuenta.activo !== null && (
                  <span className={cuenta.activo ? styles.activo : styles.inactivo}>
                    {cuenta.activo ? "Activa" : "Inactiva"}
                  </span>
                )}
              </div>
              {/* `null` representa una cuenta cuya disponibilidad no se pudo leer. En ese caso la ficha omite sus controles de gestión. */}
              {cuenta.activo !== null && (
                <div className={estilos.accionesCuenta}>
                  <details open={editarAdminId === cuenta.id}>
                    <summary className={estilos.resumenAccion}>Editar cuenta</summary>
                    <form action={editarAdmin.bind(null, cuenta.id)} className={estilos.edicion}>
                      <div className={styles.campos}><CamposAdmin cuenta={cuenta} /></div>
                      <button type="submit" className={styles.primario}>Guardar cambios</button>
                    </form>
                  </details>
                  {cuenta.activo ? (
                    <details>
                      <summary className={estilos.resumenAccion}>Desactivar cuenta</summary>
                      <p>Se cerrarán las sesiones de {cuenta.name}.</p>
                      <form action={cambiarEstadoAdmin.bind(null, cuenta.id, false)}>
                        <button type="submit" className={styles.secundario}>Confirmar desactivación</button>
                      </form>
                    </details>
                  ) : (
                    <form action={cambiarEstadoAdmin.bind(null, cuenta.id, true)}>
                      <button type="submit" className={styles.secundario}>Reactivar cuenta</button>
                    </form>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Cuando la migración está aplicada se habilita el alta. `crearAdmin` ya está vinculado al restaurante de la ficha. */}
      {gestionDisponible && (
        <form action={crearAdmin} className={estilos.altaAdmin}>
          <fieldset className={styles.grupo}>
            <legend>Agregar administrador</legend>
            <div className={styles.campos}>
              <CamposAdmin />
              <label className={styles.campo}>
                Contraseña inicial
                <input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required />
              </label>
            </div>
          </fieldset>
          <button type="submit" className={styles.primario}>Agregar administrador</button>
        </form>
      )}
    </section>
  );
}

function CamposAdmin({ cuenta }: { cuenta?: CuentaAdmin }) {
  return (
    <>
      <label className={styles.campo}>
        Nombre completo
        <input name="nombre" defaultValue={cuenta?.name} maxLength={120} required />
      </label>
      <label className={styles.campo}>
        Correo electrónico
        <input name="correo" type="email" defaultValue={cuenta?.email} maxLength={254} required />
      </label>
    </>
  );
}
