// Presentación pública del proyecto formativo, sus autores y sus principios. El contenido y las imágenes son estáticos.

   import styles from "../styles/NosotrosPage.module.css";

export function NosotrosPage() {
  return (
    <main className={styles.page}>
      <section className={styles.presentacion}>
        <h1>5 estudiantes resolviendo un problema del mundo real</h1>
        <p>
          CowPay nació como proyecto formativo del SENA, en la etapa productiva
          de 2026. La idea salió de algo que nos pasaba cada vez que salíamos a
          comer en grupo: pedir demoraba, la cuenta demoraba más, y dividirla
          era una pelea.
        </p>
      </section>

      <section className={styles.historia}>
        <article className={styles.texto}>
          <h2>Por qué existe CowPay</h2>

          <p>
            En un restaurante lleno, el mesero es el cuello de botella. Tiene
            que tomar el pedido, llevarlo a cocina, traer la cuenta, volver
            con el datáfono y después hacer cuentas a mano cuando la mesa
            quiere pagar por separado. Cada una de esas idas y vueltas es
            tiempo en que la mesa sigue ocupada.
          </p>

          <p>
            CowPay le quita al mesero las tareas que una pantalla hace mejor,
            como tomar el pedido, calcular la división y cobrar, para darle
            más tiempo de atender. El cliente pide cuando quiere, paga cuando
            quiere y se va cuando quiere.
          </p>

          <p>
            No inventamos el menú digital. Lo que sí nos parecía que faltaba
            era resolver bien la división de la cuenta y hacer que las reseñas
            fueran de gente que de verdad comió allí.
          </p>
        </article>

        {/* Las imágenes se leen desde /media/publico. Los textos alternativos describen cada foto al lector de pantalla. */}
        <figure className={styles.galeria}>
          <img
            className={styles.fotoPrincipal}
            src="/media/publico/pararestaurantes.png"
            alt="Personas reunidas en un restaurante"
          />
          <img
            src="/media/publico/pararestaurantes1.png"
            alt="Interior de un restaurante"
          />
          <img
            src="/media/publico/pararestaurantes3.png"
            alt="Personas consultando una pantalla"
          />
        </figure>
      </section>
      {/* Cada tarjeta conserva juntos el nombre, rol y aporte de la persona. Los datos se editan en esta misma sección. */}
      <section className={styles.equipo}>
        <h2>El equipo</h2>
        <p>
          Somos cinco aprendices de Análisis y Desarrollo de Software. Cada
          persona tiene una parte de CowPay a su cargo.
        </p>

        <div className={styles.tarjetasEquipo}>
          <div className={styles.persona}>
            <span className={styles.iniciales} aria-hidden="true">OR</span>
            <h3>Oscar Duvan Rojas Rico</h3>
            <strong>Comensal e integración</strong>
            <p>Desarrolla el recorrido del comensal y conecta los módulos.</p>
          </div>

          <div className={styles.persona}>
            <span className={styles.iniciales} aria-hidden="true">JU</span>
            <h3>Jhean Useche</h3>
            <strong>Sitio público</strong>
            <p>Desarrolla las páginas públicas y su navegación.</p>
          </div>

          <div className={styles.persona}>
            <span className={styles.iniciales} aria-hidden="true">SD</span>
            <h3>Santiago Díaz Palma</h3>
            <strong>Administrador y Superadmin</strong>
            <p>Desarrolla los paneles de gestión del restaurante y de CowPay.</p>
          </div>

          <div className={styles.persona}>
            <span className={styles.iniciales} aria-hidden="true">SC</span>
            <h3>Samuel Correa</h3>
            <strong>Mesero</strong>
            <p>Desarrolla las pantallas para atender mesas y seguir pedidos.</p>
          </div>

          <div className={styles.persona}>
            <span className={styles.iniciales} aria-hidden="true">SE</span>
            <h3>Santiago Evanz</h3>
            <strong>Cocina y caja</strong>
            <p>Desarrolla las pantallas de preparación y cierre de cuentas.</p>
          </div>
        </div>
      </section>

      <section className={styles.principios}>
        <h2>Tres cosas que no realizamos</h2>

        <div className={styles.tarjetasPrincipios}>
          <div className={styles.principio}>
            <h3><span aria-hidden="true">◇</span> Guardar datos de tarjetas</h3>
            <p>Los pagos de esta versión son simulados. No pedimos datos bancarios.</p>
          </div>

          <div className={styles.principio}>
            <h3><span aria-hidden="true">✓</span> Publicar reseñas sin consumo</h3>
            <p>La propuesta reserva las reseñas a quienes consumieron y pagaron en el restaurante.</p>
          </div>

          <div className={styles.principio}>
            <h3><span aria-hidden="true">=</span> Cobrar un porcentaje por venta</h3>
            <p>Los planes se plantean con una mensualidad fija para el restaurante.</p>
          </div>
        </div>
      </section>

      <section className={styles.sena}>
        <h2>Nació como un proyecto formativo del SENA</h2>
        <p>
          CowPay se desarrolla en la etapa productiva del programa de Análisis y
          Desarrollo de Software, en el Centro de Biotecnología Agropecuaria de
          Mosquera. El equipo escribe el código del proyecto.
        </p>
      </section>
    </main>
  );
}
