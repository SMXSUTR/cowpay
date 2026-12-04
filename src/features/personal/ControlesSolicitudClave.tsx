"use client";

import { useFormStatus } from "react-dom";
import styles from "./ControlesSolicitudClave.module.css";

// Traduce los códigos de error del servidor a mensajes del formulario.
export function ErrorSolicitudClave({ error }: { error?: string }) {
  // El id del mensaje permite enlazarlo al campo con aria-describedby.
  if (error === "correo") {
    return <p className={styles.error} id="error-recuperacion" role="alert">Escribe un correo electrónico válido.</p>;
  }
  if (error === "envio") {
    return <p className={styles.error} role="alert">No pudimos enviar la solicitud. Inténtalo de nuevo.</p>;
  }
  return null;
}

// Lee el estado del formulario padre y evita otro envío mientras espera respuesta.
export function BotonSolicitudClave({ className }: { className: string }) {
  // useFormStatus indica si el <form> que contiene al botón sigue esperando respuesta.
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={`${className} ${styles.boton}`} disabled={pending}>
      {pending ? "Enviando solicitud…" : "Enviar solicitud"}
    </button>
  );
}
