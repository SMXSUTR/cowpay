import { LIMITE_FOTO_PERSONAL_KB } from "../../features/admin/foto-personal";

// undefined conserva la foto existente y false indica un archivo inválido.
export async function leerFotoPersonal(archivo: FormDataEntryValue | null) {
  if (archivo === null || (typeof archivo !== "string" && archivo.size === 0)) return undefined;
  if (typeof archivo === "string" || archivo.size > LIMITE_FOTO_PERSONAL_KB * 1024) return false;
  // Lee los bytes de la foto para reconocer su formato y convertirla en texto que podamos guardar.
  const bytes = Buffer.from(await archivo.arrayBuffer());
  // Reconoce el formato por los primeros bytes del archivo, que no dependen del nombre ni del MIME enviado.
  const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const webp = bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  const mime = png ? "image/png" : jpeg ? "image/jpeg" : webp ? "image/webp" : null;
  // La URL data: contiene la imagen codificada para guardarla y mostrarla sin un archivo aparte.
  return mime ? `data:${mime};base64,${bytes.toString("base64")}` : false;
}

export function leerDatosPersonal(datos: FormData) {
  // Los nombres coinciden con los controles del formulario de personal.
  const nombre = datos.get("nombre");
  const correo = datos.get("correo");
  if (typeof nombre !== "string" || typeof correo !== "string") return null;
  const name = nombre.trim();
  const email = correo.trim().toLowerCase();
  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return { name, email };
}
