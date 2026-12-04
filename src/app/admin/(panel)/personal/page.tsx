import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { PersonalPage } from "../../../../features/admin/pages/PersonalPage";
import { esCargoPersonal } from "../../../../features/personal/cargos";
import { requerirSesionAdmin } from "../../../../server/auth/admin";
import { enviarCorreoDeClave, notificarCambioDeClavePersonal } from "../../../../server/auth/correo-restablecimiento";
import {
  administrarCuentaPersonal,
  cancelarSolicitudPersonal,
  editarCuentaPersonal,
  listarPersonal,
  prepararEnlacePersonal,
  retirarEnlacePersonal,
  solicitudesDePersonal,
} from "../../../../server/auth/gestion-personal";
import { leerDatosPersonal, leerFotoPersonal } from "../../../../server/auth/datos-personal";
import { accesosPersonal } from "../../../../server/auth/personal";

// La redirección conserva la pestaña y puede reabrir el formulario que necesita correcciones.
function urlPersonal(alta: string, vista: unknown, formulario?: "crear" | { editar: string }) {
  // `URLSearchParams` codifica los valores de la pestaña, el resultado y el ID que puede reabrir el editor.
  const query = new URLSearchParams({ alta });
  if (esCargoPersonal(vista)) query.set("cargo", vista);
  if (formulario === "crear") query.set("crear", "1");
  if (formulario && formulario !== "crear") query.set("editar", formulario.editar);
  return `/admin/personal?${query}`;
}

// El alta recibe el formulario del navegador y toma el restaurante de la sesión. Better Auth crea la cuenta del cargo.
async function crearPersonal(datos: FormData) {
  "use server";

  const { user } = await requerirSesionAdmin();
  const { restauranteId } = user;
  const perfil = leerDatosPersonal(datos);
  const password = datos.get("password");
  const cargo = datos.get("cargo");
  const vista = datos.get("vista");

  if (
    !perfil ||
    typeof password !== "string" || password.length < 8 || password.length > 128 ||
    (cargo !== "mesero" && cargo !== "cocina" && cargo !== "caja")
  ) {
    redirect(urlPersonal("campos", vista, "crear"));
  }

  // Aunque el navegador prepara la foto, el servidor vuelve a validar el archivo antes de entregarlo a Better Auth.
  const foto = await leerFotoPersonal(datos.get("foto"));
  if (foto === false) redirect(urlPersonal("foto-invalida", vista, "crear"));
  const { auth, buscarPorCorreo } = accesosPersonal[cargo];
  const { name, email } = perfil;
  let resultado = "error";

  try {
    if (await buscarPorCorreo(email)) {
      resultado = "correo-ocupado";
    } else {
      const alta = await auth.api.signUpEmail({
        body: {
          name,
          email,
          password,
          restauranteId,
          ...(foto && { image: foto }),
        },
      }).catch(() => null);

      // Better Auth puede devolver un usuario ficticio si otra alta ganó la carrera.
      const cuenta = await buscarPorCorreo(email);
      if (cuenta) resultado = cuenta.id === alta?.user.id ? "creado" : "correo-ocupado";
    }
  } catch {
    resultado = "error";
  }

  if (resultado === "error") {
    console.error("No se pudo crear la cuenta de personal.");
  }

  redirect(urlPersonal(resultado, cargo.toUpperCase(), resultado !== "creado" ? "crear" : undefined));
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ alta?: string; cargo?: string; crear?: string; editar?: string }>;
}) {
  const { user } = await requerirSesionAdmin();
  // Las cuentas y solicitudes se cargan en el servidor para el restaurante de la sesión antes de pasar a la vista.
  const [cuentas, solicitudes, { alta, cargo, crear, editar }] = await Promise.all([
    listarPersonal(user.restauranteId),
    solicitudesDePersonal(user.restauranteId),
    searchParams,
  ]);

  // La vista recibe el equipo, las solicitudes y dos funciones de servidor para usar como `action` de sus formularios.
  return <PersonalPage crearPersonal={crearPersonal} gestionarPersonal={gestionarPersonal}
    cuentas={cuentas} solicitudes={solicitudes} resultado={alta}
    cargoActivo={esCargoPersonal(cargo) ? cargo : "COCINA"} abrirCreacion={crear === "1"}
    editarId={typeof editar === "string" ? editar : undefined} />;
}

async function gestionarPersonal(datos: FormData) {
  "use server";

  const { user } = await requerirSesionAdmin();
  const { restauranteId } = user;
  const cargo = datos.get("cargo");
  const id = datos.get("id");
  // `AccionCuenta` incluye el cargo, el ID y la operación como campos ocultos. Siguen siendo datos del formulario y se validan aquí.
  const operacion = datos.get("operacion");
  const vista = datos.get("vista");

  if (!esCargoPersonal(cargo) || typeof id !== "string" || !id || id.length > 128) {
    redirect(urlPersonal("campos", vista));
  }

  // Los servicios de gestión usan el cargo, la cuenta y el restaurante de la sesión para limitar las operaciones en Prisma.
  const cuenta = { cargo, id, restauranteId };
  let resultado = "error";
  let vistaFinal = vista;
  let formulario: { editar: string } | undefined;
  try {
    switch (operacion) {
      case "activar":
      case "inactivar":
      case "eliminar":
        resultado = (await administrarCuentaPersonal(cuenta, operacion)) ? operacion : "no-disponible";
        break;
      case "cancelar":
        resultado = (await cancelarSolicitudPersonal(cuenta)).count ? "cancelada" : "no-disponible";
        break;
      case "enviar": {
        const base = URL.parse(process.env.BETTER_AUTH_URL?.trim() || "");
        if (base?.protocol !== "http:" && base?.protocol !== "https:") {
          resultado = "correo-url";
          break;
        }
        const enlace = new URL("/personal/restablecer", base);
        // El servicio de gestión prepara el enlace y registra el token antes del envío. El mensaje solo incluye el valor utilizable.
        const envio = await prepararEnlacePersonal(cuenta);
        if (!envio) {
          resultado = "no-disponible";
          break;
        }
        enlace.searchParams.set("token", envio.token);
        const estadoCorreo = await enviarCorreoDeClave(
          envio.email,
          "Recupera tu cuenta de personal de CowPay",
          `Tu administrador aprobó el cambio de contraseña. Abre este enlace de un solo uso, válido por 30 minutos:\n${enlace}\n\nSi no pediste el cambio, puedes ignorar este correo.`,
        );
        // Si el correo falla, se retira el enlace guardado para dejar la solicitud disponible para otro intento.
        if (estadoCorreo !== "enviado") await retirarEnlacePersonal(cuenta, envio.token);
        resultado = estadoCorreo === "enviado" ? "enviada" : estadoCorreo;
        break;
      }
      case "editar": {
        const perfil = leerDatosPersonal(datos);
        const destino = datos.get("cargoNuevo");
        const clave = String(datos.get("clave") ?? "");
        const confirmacion = String(datos.get("confirmacion") ?? "");
        formulario = { editar: id };
        if (!perfil || !esCargoPersonal(destino)) {
          resultado = "campos";
          break;
        }
        if ((clave && (clave.length < 8 || clave.length > 128)) || clave !== confirmacion) {
          resultado = "clave-invalida";
          break;
        }
        const foto = await leerFotoPersonal(datos.get("foto"));
        if (foto === false) {
          resultado = "foto-invalida";
          break;
        }
        // Una foto nueva reemplaza la anterior. null la elimina y undefined la conserva.
        const image = foto ?? (datos.has("quitarFoto") ? null : undefined);
        const cambio = await editarCuentaPersonal(cuenta, destino, { ...perfil, image }, clave || undefined);
        if (!cambio) {
          resultado = "no-disponible";
          break;
        }
        formulario = undefined;
        // Si el cargo cambia, la redirección abre la pestaña del cargo nuevo, donde queda la cuenta editada.
        vistaFinal = destino;
        resultado = cambio.claveCambiada
          ? (await notificarCambioDeClavePersonal(cambio.email) ? "clave-cambiada" : "clave-sin-correo")
          : cambio.sesionesCerradas ? "perfil-sesiones" : "perfil-guardado";
        break;
      }
    }
  } catch (error) {
    if (operacion === "editar" && error && typeof error === "object" && "code" in error && error.code === "P2002") {
      resultado = "correo-ocupado";
    } else {
      console.error("No se pudo completar una operación de gestión del personal.");
    }
  }

  // `revalidatePath` también actualiza el contador de solicitudes en el inicio de administración.
  revalidatePath("/admin");
  redirect(urlPersonal(resultado, vistaFinal, formulario));
}
