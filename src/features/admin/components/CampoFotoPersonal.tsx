"use client";

import { useId, useRef, useState, type ChangeEvent } from "react";
import { FORMATO_FOTO_PERSONAL, LIMITE_FOTO_PERSONAL_KB, prepararFotoPersonal } from "../foto-personal";
import styles from "../styles/PersonalPage.module.css";

const preparandoFoto = "Preparando la foto…";

export function CampoFotoPersonal({ tieneFoto = false }: { tieneFoto?: boolean }) {
  // El ID enlaza los textos de ayuda y estado con el campo. La referencia permite limpiar el selector y devolverle el foco.
  const id = useId();
  const entrada = useRef<HTMLInputElement>(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState(false);

  async function elegirFoto(evento: ChangeEvent<HTMLInputElement>) {
    const input = evento.currentTarget;
    const archivo = input.files?.[0];
    setError(false);
    setMensaje(archivo ? preparandoFoto : "");
    // La validación del navegador bloquea el envío mientras se prepara la imagen.
    input.setCustomValidity(archivo ? preparandoFoto : "");
    if (!archivo) return;

    try {
      const foto = await prepararFotoPersonal(archivo);
      // Si se eligió otro archivo durante la preparación, se descarta el resultado anterior.
      if (input.files?.[0] !== archivo) return;

      // El selector conserva la versión optimizada para que viaje en el FormData.
      if (foto !== archivo) {
        const datos = new DataTransfer();
        datos.items.add(foto);
        input.files = datos.files;
      }

      input.setCustomValidity("");
      setMensaje(foto === archivo ? "" : "Foto optimizada y lista para guardar.");
    } catch {
      if (input.files?.[0] !== archivo) return;
      const aviso = "No se pudo preparar la foto. Elige otro archivo JPG, PNG o WebP.";
      input.setCustomValidity(aviso);
      setError(true);
      setMensaje(aviso);
    }
  }

  // Quitar la selección limpia el archivo nuevo. La casilla `quitarFoto` es la que solicita borrar la foto guardada.
  function quitarSeleccion() {
    const input = entrada.current;
    if (!input) return;
    input.value = "";
    input.setCustomValidity("");
    setError(false);
    setMensaje("");
    input.focus();
  }

  return (
    <div className={styles.campoFoto}>
      <label>Foto (opcional)
        <input
          ref={entrada}
          name="foto"
          type="file"
          accept={FORMATO_FOTO_PERSONAL}
          onChange={elegirFoto}
          aria-invalid={error || undefined}
          aria-describedby={`${id}-ayuda ${id}-mensaje`}
        />
        <small id={`${id}-ayuda`}>JPG, PNG o WebP. Las fotos grandes se reducen a {LIMITE_FOTO_PERSONAL_KB} KB o menos.</small>
      </label>
      <small id={`${id}-mensaje`} role={error ? "alert" : "status"} className={error ? styles.errorFoto : undefined} hidden={!mensaje}>
        {mensaje}
      </small>
      {error && (
        <button type="button" className={styles.quitarSeleccionFoto} onClick={quitarSeleccion}>Quitar selección</button>
      )}
      {tieneFoto && (
        <label className={styles.quitarFoto}><input name="quitarFoto" type="checkbox" /> Quitar foto anterior</label>
      )}
    </div>
  );
}
