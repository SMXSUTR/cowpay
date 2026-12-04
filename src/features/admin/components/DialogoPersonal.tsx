"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import styles from "../styles/PersonalPage.module.css";

export function DialogoPersonal({
  titulo, etiqueta, disparador, clase, abierto = false, children,
}: {
  titulo: string;
  etiqueta?: string;
  disparador: ReactNode;
  clase?: string;
  abierto?: boolean;
  children: ReactNode;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();

  // Tras una redirección, el servidor puede pedir que se abra el diálogo para mostrar un error del formulario.
  useEffect(() => {
    const actual = dialogo.current;
    if (abierto && actual && !actual.open) actual.showModal();
  }, [abierto]);

  // `disparador` ocupa el botón de apertura y `children` contiene el formulario o la confirmación.
  return (
    <>
      <button type="button" className={clase} aria-label={etiqueta} title={etiqueta}
        aria-haspopup="dialog" onClick={() => dialogo.current?.showModal()}>
        {disparador}
      </button>
      <dialog ref={dialogo} className={styles.dialogo} aria-labelledby={idTitulo}>
        <div className={styles.dialogoCabeza}>
          <h2 id={idTitulo}>{titulo}</h2>
          <button type="button" className={styles.iconoAccion} aria-label="Cerrar"
            onClick={() => dialogo.current?.close()}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {children}
      </dialog>
    </>
  );
}

// El botón busca el diálogo que lo contiene para cerrarlo sin enviar el formulario.
export function CancelarDialogoPersonal() {
  return (
    <button type="button" onClick={(evento) => evento.currentTarget.closest("dialog")?.close()}>
      Cancelar
    </button>
  );
}
