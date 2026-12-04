import { History, Pencil, Plus, Trash2, UserRoundCheck, UserRoundX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cargosPersonal, type CargoPersonal } from "../../personal/cargos";
import { BotonPersonal } from "../components/BotonPersonal";
import { CampoClavePersonal } from "../components/CampoClavePersonal";
import { CampoFotoPersonal } from "../components/CampoFotoPersonal";
import { CancelarDialogoPersonal, DialogoPersonal } from "../components/DialogoPersonal";
import { LIMITE_FOTO_PERSONAL_KB } from "../foto-personal";
import styles from "../styles/PersonalPage.module.css";

type Cuenta = {
  id: string; name: string; email: string; activo: boolean; cargo: CargoPersonal;
  image: string | null;
};
type Solicitud = { cargo: CargoPersonal; cuentaId: string; solicitadaEn: Date; venceEn: Date | null };
type Accion = (datos: FormData) => Promise<void>;

// Los códigos de la URL se convierten en mensajes conocidos. Así la vista presenta el resultado de la acción.
const mensajes = {
  creado: "Cuenta de personal creada.",
  campos: "Revisa los campos del formulario.",
  "correo-ocupado": "Este correo electrónico ya está en uso para este cargo.",
  activar: "Cuenta reactivada.",
  inactivar: "Cuenta desactivada. Se cerraron sus sesiones.",
  eliminar: "Cuenta eliminada.",
  cancelada: "Solicitud descartada.",
  enviada: "El proveedor de correo aceptó el envío del enlace.",
  "correo-config": "Falta configurar el correo en el servidor. Revisa GMAIL_SMTP_USER y GMAIL_SMTP_APP_PASSWORD si usas Gmail, o RESEND_API_KEY si usas Resend.",
  "correo-url": "Configura BETTER_AUTH_URL con la dirección de CowPay para generar el enlace.",
  "correo-prueba": "El remitente de prueba de Resend solo permite enviar al correo de la cuenta. Usa un remitente de un dominio verificado para enviar a otros correos.",
  "correo-dominio": "Resend rechazó el dominio del remitente. Revisa RESEND_FROM_EMAIL y la verificación del dominio.",
  "correo-credenciales": "El servicio de correo rechazó la credencial de envío. Revisa la contraseña de aplicación de Gmail o la clave de Resend.",
  "correo-limite": "Se alcanzó un límite de envío. Inténtalo más tarde.",
  "correo-conexion": "El servidor no pudo conectarse con el servicio de correo. Inténtalo de nuevo.",
  "correo-error": "El servicio de correo rechazó el envío. Revisa la dirección del destinatario y la configuración del remitente.",
  "clave-cambiada": "Contraseña actualizada. Se cerraron las sesiones y se envió una notificación.",
  "clave-sin-correo": "Contraseña actualizada y sesiones cerradas. No se pudo enviar la notificación.",
  "clave-invalida": "La contraseña debe tener entre 8 y 128 caracteres y coincidir con la confirmación.",
  "foto-invalida": `Elige una imagen JPG, PNG o WebP de hasta ${LIMITE_FOTO_PERSONAL_KB} KB.`,
  "perfil-guardado": "Datos de la cuenta actualizados.",
  "perfil-sesiones": "Datos de la cuenta actualizados. Se cerraron sus sesiones anteriores.",
  "no-disponible": "La cuenta o la solicitud ya no está disponible para esa acción.",
  error: "No se pudo completar la operación. Intenta de nuevo en un momento.",
} as const;

const fecha = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota",
});

const vistas = {
  COCINA: { plural: "Cocineros", titulo: "Nómina de cocina" },
  MESERO: { plural: "Meseros", titulo: "Nómina de meseros" },
  CAJA: { plural: "Cajeros", titulo: "Nómina de caja" },
} as const;
const ordenCargos = ["COCINA", "MESERO", "CAJA"] as const;

// Los formularios envían la operación y la cuenta a la misma acción del servidor, que comprueba el restaurante de la sesión.
function AccionCuenta({
  cuenta, operacion, accion, vista, children, className,
}: {
  cuenta: Cuenta; operacion: string; accion: Accion; vista: CargoPersonal;
  children: ReactNode; className?: string;
}) {
  return (
    <form action={accion} className={className}>
      <input type="hidden" name="cargo" value={cuenta.cargo} />
      <input type="hidden" name="id" value={cuenta.id} />
      <input type="hidden" name="operacion" value={operacion} />
      <input type="hidden" name="vista" value={vista} />
      {children}
    </form>
  );
}

function IdentidadCuenta({ cuenta }: { cuenta: Cuenta }) {
  // Si la cuenta no tiene una foto en uno de los formatos admitidos, el avatar muestra las iniciales.
  const iniciales = cuenta.name.trim().split(/\s+/).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();
  const foto = cuenta.image && /^data:image\/(png|jpeg|webp);base64,/.test(cuenta.image) ? cuenta.image : null;
  return (
    <div className={styles.persona}>
      {foto
        ? <Image className={styles.avatar} src={foto} alt="" width={34} height={34} unoptimized />
        : <span className={styles.avatar} aria-hidden="true">{iniciales}</span>}
      <div className={styles.identidad}>
        <strong>{cuenta.name}</strong>
        <span>{cuenta.email}</span>
      </div>
    </div>
  );
}

function EstadoCuenta({ activo }: { activo: boolean }) {
  return <span className={activo ? styles.activa : styles.inactiva}>{activo ? "Activo" : "Inactivo"}</span>;
}

function CamposPersona({ cargo, cuenta }: { cargo: CargoPersonal; cuenta?: Cuenta }) {
  return (
    <div className={`${styles.camposClave} ${styles.camposPersona}`}>
      <label>Nombre completo
        <input name="nombre" placeholder="Ej. Carlos Ruiz" defaultValue={cuenta?.name} maxLength={120} required />
      </label>
      <label>Correo electrónico
        <input name="correo" placeholder="nombre@ejemplo.com" defaultValue={cuenta?.email}
          type="email" maxLength={254} required />
      </label>
      <label>Cargo
        <select name={cuenta ? "cargoNuevo" : "cargo"} defaultValue={cuenta ? cargo : cargo.toLowerCase()} required>
          {ordenCargos.map((opcion) => (
            <option key={opcion} value={cuenta ? opcion : opcion.toLowerCase()}>{cargosPersonal[opcion].nombre}</option>
          ))}
        </select>
      </label>
    </div>
  );
}

function AccionesDeCuenta({
  cuenta, accion, vista, abierto, mensaje,
}: { cuenta: Cuenta; accion: Accion; vista: CargoPersonal; abierto: boolean; mensaje?: string | null }) {
  // Cada acción reutiliza `AccionCuenta`, mientras el diálogo de eliminación añade una confirmación antes de enviarla.
  const accionEstado = cuenta.activo ? "Desactivar" : "Reactivar";
  const IconoEstado = cuenta.activo ? UserRoundX : UserRoundCheck;
  return (
    <div className={styles.acciones}>
      <DialogoPersonal titulo="Editar cuenta" etiqueta={`Gestionar a ${cuenta.name}`}
        disparador={<Pencil size={16} aria-hidden="true" />} clase={styles.iconoAccion} abierto={abierto}>
        {abierto && mensaje && <p className={styles.alerta} role="alert">{mensaje}</p>}
        <AccionCuenta cuenta={cuenta} operacion="editar" accion={accion} vista={vista} className={styles.formulario}>
          <CamposPersona cargo={cuenta.cargo} cuenta={cuenta} />
          <CampoFotoPersonal tieneFoto={Boolean(cuenta.image)} />
          <div className={styles.encabezadoClave}>
            <h3>Cambiar contraseña (opcional)</h3>
            <p className={styles.secundario}>Déjala en blanco para conservarla. Una contraseña nueva cierra las sesiones de esta cuenta.</p>
          </div>
          <div className={styles.camposClave}>
            <CampoClavePersonal nombre="clave" etiqueta="Contraseña nueva" placeholder="Mínimo 8 caracteres" />
            <CampoClavePersonal nombre="confirmacion" etiqueta="Confirmar contraseña" />
          </div>
          <div className={styles.pieDialogo}>
            <CancelarDialogoPersonal />
            <BotonPersonal className={styles.principal}>Guardar cambios</BotonPersonal>
          </div>
        </AccionCuenta>
      </DialogoPersonal>
      <AccionCuenta cuenta={cuenta} operacion={cuenta.activo ? "inactivar" : "activar"} accion={accion} vista={vista}>
        <BotonPersonal className={styles.iconoAccion} etiqueta={`${accionEstado} a ${cuenta.name}`}>
          <IconoEstado size={16} aria-hidden="true" />
        </BotonPersonal>
      </AccionCuenta>
      <DialogoPersonal titulo="Eliminar cuenta" etiqueta={`Eliminar a ${cuenta.name}`}
        disparador={<Trash2 size={16} aria-hidden="true" />} clase={`${styles.iconoAccion} ${styles.borrar}`}>
        <AccionCuenta cuenta={cuenta} operacion="eliminar" accion={accion} vista={vista} className={styles.formulario}>
          <p>Se eliminará el acceso de {cuenta.name} y se cerrarán sus sesiones. Esta acción es permanente.</p>
          <div className={styles.pieDialogo}>
            <CancelarDialogoPersonal />
            <BotonPersonal className={styles.peligro}>Eliminar cuenta</BotonPersonal>
          </div>
        </AccionCuenta>
      </DialogoPersonal>
    </div>
  );
}

export function PersonalPage({
  crearPersonal, gestionarPersonal, cuentas, solicitudes, resultado, cargoActivo, abrirCreacion, editarId,
}: {
  crearPersonal: Accion;
  gestionarPersonal: Accion;
  cuentas: Cuenta[];
  solicitudes: Solicitud[];
  resultado?: string;
  cargoActivo: CargoPersonal;
  abrirCreacion: boolean;
  editarId?: string;
}) {
  const mensaje = resultado && Object.hasOwn(mensajes, resultado) ? mensajes[resultado as keyof typeof mensajes] : null;
  const error = resultado && (resultado.startsWith("correo-") ||
    ["error", "campos", "foto-invalida", "clave-sin-correo", "clave-invalida", "no-disponible"].includes(resultado));
  // El cargo forma parte de la identidad porque las cuentas de cada cargo tienen su propio modelo.
  const porId = new Map(cuentas.map((cuenta) => [`${cuenta.cargo}:${cuenta.id}`, cuenta]));
  // La bandeja agrupa solicitudes de todos los cargos y solo muestra las de cuentas activas.
  const solicitudesVisibles = solicitudes.flatMap((solicitud) => {
    const cuenta = porId.get(`${solicitud.cargo}:${solicitud.cuentaId}`);
    return cuenta?.activo ? [{ solicitud, cuenta }] : [];
  });
  const ahora = Date.now();
  // La pestaña filtra la nómina. El ID de edición permite volver a abrir el diálogo de esa fila.
  const equipo = cuentas.filter(({ cargo }) => cargo === cargoActivo);
  const hayEditor = equipo.some(({ id }) => id === editarId);

  return (
    <div className={styles.page}>
      <header className={styles.cabecera}>
        <div>
          <h1>Cuentas de personal</h1>
          <p>Gestiona las cuentas del equipo de tu restaurante.</p>
        </div>
        <DialogoPersonal key={`${cargoActivo}-${resultado ?? ""}-${abrirCreacion}`}
          titulo="Nuevo miembro del personal" disparador={<><Plus size={17} aria-hidden="true" /> Crear cuenta</>}
          clase={styles.principal} abierto={abrirCreacion}>
          {abrirCreacion && mensaje && <p className={styles.alerta} role="alert">{mensaje}</p>}
          <form className={styles.formulario} action={crearPersonal}>
            <input type="hidden" name="vista" value={cargoActivo} />
            <CamposPersona cargo={cargoActivo} />
            <div className={styles.camposClave}>
              <CampoClavePersonal nombre="password" etiqueta="Contraseña inicial" placeholder="Mínimo 8 caracteres" requerido />
              <CampoFotoPersonal />
            </div>
            <div className={styles.pieDialogo}>
              <CancelarDialogoPersonal />
              <BotonPersonal className={styles.principal}>Crear cuenta</BotonPersonal>
            </div>
          </form>
        </DialogoPersonal>
      </header>

      {mensaje && !abrirCreacion && !hayEditor && <p className={error ? styles.alerta : styles.aviso} role={error ? "alert" : "status"}>{mensaje}</p>}

      <nav className={styles.pestanas} aria-label="Cargos del personal">
        {ordenCargos.map((cargo) => (
          <Link href={`/admin/personal?cargo=${cargo}`} key={cargo} scroll={false}
            aria-current={cargo === cargoActivo ? "page" : undefined}>
            {vistas[cargo].plural}
          </Link>
        ))}
      </nav>

      <div className={styles.columnas}>
        <section className={styles.panel} aria-labelledby="titulo-equipo">
          <h2 id="titulo-equipo">{vistas[cargoActivo].titulo}</h2>
          <div className={styles.tablaContenedor}>
            <table className={styles.tabla} aria-labelledby="titulo-equipo">
              <thead>
                <tr>
                  <th scope="col">Nombre completo</th>
                  <th scope="col">Estado</th><th scope="col" className={styles.celdaAcciones}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {equipo.map((cuenta) => (
                  <tr key={cuenta.id}>
                    <th scope="row"><IdentidadCuenta cuenta={cuenta} /></th>
                    <td><EstadoCuenta activo={cuenta.activo} /></td>
                    <td className={styles.celdaAcciones}>
                      <AccionesDeCuenta key={resultado} cuenta={cuenta} accion={gestionarPersonal} vista={cargoActivo}
                        abierto={cuenta.id === editarId} mensaje={mensaje} />
                    </td>
                  </tr>
                ))}
                {!equipo.length && (
                  <tr><td colSpan={3} className={styles.tablaVacia}>Aún no hay cuentas de este cargo.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <aside className={styles.lateral} aria-label="Actividad del equipo">
          <section className={styles.panel} aria-labelledby="titulo-historial">
            <h2 id="titulo-historial">Historial de atendidos</h2>
            <table className={styles.tabla} aria-labelledby="titulo-historial">
              <thead><tr><th scope="col">Fecha</th><th scope="col">Mesa</th><th scope="col">Comensales</th><th scope="col">Total</th></tr></thead>
              <tbody><tr><td colSpan={4} className={styles.tablaVacia}>
                <History size={18} aria-hidden="true" /> El historial de atenciones aún no está disponible.
              </td></tr></tbody>
            </table>
          </section>

          <section className={styles.panel} id="solicitudes" aria-labelledby="titulo-solicitudes">
            <h2 id="titulo-solicitudes">Solicitudes de contraseña</h2>
            {!solicitudesVisibles.length && <p className={styles.secundario}>No hay solicitudes de recuperación.</p>}
            <ul className={styles.lista}>
              {solicitudesVisibles.map(({ solicitud, cuenta }) => {
                // Si la fecha de vencimiento todavía está en el futuro, se ofrece revocar el enlace. En otro caso, se puede aprobar el envío.
                const vigente = solicitud.venceEn && solicitud.venceEn.getTime() > ahora ? solicitud.venceEn : null;
                return (
                  <li className={styles.fila} key={`${cuenta.cargo}:${cuenta.id}`}>
                    <div className={styles.identidad}>
                      <strong>{cuenta.name}</strong>
                      <span>{cargosPersonal[cuenta.cargo].nombre} · {cuenta.email}</span>
                      <span>{vigente ? `Enlace válido hasta ${fecha.format(vigente)}` : `Solicitada el ${fecha.format(solicitud.solicitadaEn)}`}</span>
                    </div>
                    <div className={styles.acciones}>
                      {!vigente && (
                        <AccionCuenta cuenta={cuenta} operacion="enviar" accion={gestionarPersonal} vista={cargoActivo}>
                          <BotonPersonal className={styles.principal}>Aprobar y enviar enlace</BotonPersonal>
                        </AccionCuenta>
                      )}
                      <AccionCuenta cuenta={cuenta} operacion="cancelar" accion={gestionarPersonal} vista={cargoActivo}>
                        <BotonPersonal>{vigente ? "Revocar enlace" : "Descartar"}</BotonPersonal>
                      </AccionCuenta>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
