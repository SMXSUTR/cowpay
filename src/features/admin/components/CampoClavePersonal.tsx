"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState } from "react";
import styles from "../styles/PersonalPage.module.css";

export function CampoClavePersonal({
  etiqueta, nombre, requerido = false, placeholder,
}: {
  etiqueta: string; nombre: string; requerido?: boolean; placeholder?: string;
}) {
  // Cada instancia tiene su propio ID y alterna la visibilidad sin cambiar la contraseña escrita.
  const id = useId();
  const [visible, setVisible] = useState(false);
  // `nombre` es la clave que leerá la acción en `FormData`. `requerido` distingue el alta de un cambio opcional.
  return (
    <div className={styles.campoClave}>
      <label htmlFor={id}>{etiqueta}</label>
      <div className={styles.entradaClave}>
        <input id={id} name={nombre} type={visible ? "text" : "password"} autoComplete="new-password"
          placeholder={placeholder} minLength={8} maxLength={128} required={requerido} />
        <button type="button" aria-label={visible ? `Ocultar ${etiqueta.toLowerCase()}` : `Mostrar ${etiqueta.toLowerCase()}`}
          aria-controls={id} onClick={() => setVisible(!visible)}>
          {visible ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
