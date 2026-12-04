"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, TriangleAlert } from "lucide-react";
import type { SubmitEvent } from "react";
import styles from "../styles/AbrirCajaPage.module.css";

// Nombre del cajero que tiene la sesión abierta.
type AbrirCajaPageProps = {
  nombreCajero: string;
};

// Opciones del selector de turno.
const turnos = ["Mañana", "Tarde", "Noche"];

// Pantalla para abrir la caja: base inicial en efectivo y turno.
export function AbrirCajaPage({ nombreCajero }: AbrirCajaPageProps) {
  const router = useRouter();

  // Demostración: la apertura todavía no se guarda en la base de datos.
  function abrirCaja(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    // Después del envío, abre CuentasPage desde el navegador.
    router.push("/caja/cuentas");
  }

  return (
    <main className={styles.page}>
      <section className={styles.tarjeta} aria-labelledby="titulo-abrir">
        <header className={styles.encabezado}>
          <h1 id="titulo-abrir">Abrir caja</h1>
          <p>Registra la base inicial para empezar el turno.</p>
        </header>

        <form className={styles.formulario} onSubmit={abrirCaja}>
          {/* Base inicial: pasos de 1.000 pesos */}
          <div className={styles.campo}>
            <label htmlFor="base">Base inicial en efectivo</label>
            <div className={styles.entradaPesos}>
              <span aria-hidden="true">$</span>
              <input
                id="base"
                name="base"
                type="number"
                min="0"
                step="1000"
                defaultValue="200000"
                required
              />
            </div>
          </div>

          <div className={styles.campo}>
            <label htmlFor="turno">Turno</label>
            <select id="turno" name="turno" defaultValue="Noche">
              {turnos.map((turno) => (
                <option key={turno} value={turno}>
                  {turno}
                </option>
              ))}
            </select>
          </div>

          {/* La base se compara con el cierre al final del turno */}
          <p className={styles.aviso}>
            <TriangleAlert size={16} aria-hidden="true" />
            Verifica el efectivo físico antes de continuar. Esta base se compara
            con el cierre al final del turno.
          </p>

          <button type="submit" className={styles.boton}>
            <ArrowRight size={18} aria-hidden="true" />
            Abrir caja y comenzar turno
          </button>
        </form>

        {/* Quién está abriendo la caja */}
        {/* El nombre viene de la sesión consultada en /caja/abrir. */}
        <p className={styles.cajero}>Cajero: {nombreCajero}</p>
      </section>
    </main>
  );
}
