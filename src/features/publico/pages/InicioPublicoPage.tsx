"use client";

// Portada pública con contenido escrito en el archivo. Los planes, cifras, restaurantes destacados y testimonios se muestran sin consultar servicios.
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import type { MouseEvent } from "react";
import styles from "../styles/InicioPublicoPage.module.css";
import PasosParaUsarCowpay from "../components/PasosParaUsarCowpay";
import stylesPasos from "../components/styles/PasosParaUsarCowpay.module.css";

export function InicioPublicoPage() {
  function verMas(evento: MouseEvent<HTMLButtonElement>) {
    const boton = evento.currentTarget;
    // El contenido plegable debe quedar justo antes de «Ver más». El botón actualiza el texto y el estado accesible.
    const texto = boton.previousElementSibling;
    if (!(texto instanceof HTMLElement)) return;

    texto.hidden = !texto.hidden;
    boton.textContent = texto.hidden ? "Ver más" : "Ver menos";
    boton.setAttribute("aria-expanded", String(!texto.hidden));
  }

  return (
    <main className={styles.inicio}>
      <section className={styles.hero}>
        <div className={styles.textoHero}>
          <h1>
            El pago de tu mesa,
            <br />
            <span className={styles.verde}>sin esperar la cuenta.</span>
          </h1>

          <p>
            Escanea el QR de tu mesa, pide desde tu celular, divide la cuenta
            con quien quieras y paga. Sin filas, sin llamar al mesero tres
            veces, sin discutir quién pidió qué.
          </p>

          <div className={styles.botones}>
            <button className={styles.primario}>
              <ArrowRight size={18} />
              Crear cuenta gratis
            </button>
            <button className={styles.secundario}>
              <Search size={18} />
              Ver restaurantes
            </button>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>+120</strong>
              <span>Restaurantes aliados</span>
            </div>
            <div className={styles.stat}>
              <strong>4,8</strong>
              <span>Calificación promedio</span>
            </div>
            <div className={styles.stat}>
              <strong className={styles.verde}>-40%</strong>
              <span>Tiempo de espera</span>
            </div>
          </div>
        </div>

        <div className={styles.galeriaHero}>
          <div className={styles.fotoHero}>
            <img
              src="/media/publico/inicio1.png"
              alt="Amigos usando el celular en una mesa de restaurante"
              className={styles.imagen}
            />
          </div>

          <div className={styles.fotoHero}>
            <img
              src="/media/publico/nosotros-fila-restaurante.png"
              alt="Personas haciendo fila frente a un restaurante"
              className={styles.imagen}
              loading="lazy"
            />
          </div>

          <div className={styles.fotoHero}>
            <img
              src="/media/publico/nosotros-menu-digital.png"
              alt="Un comensal consulta el menú en una tableta"
              className={styles.imagen}
              loading="lazy"
            />
          </div>

          <div className={styles.fotoHero}>
            <img
              src="/media/publico/nosotros-pago-mesa.png"
              alt="Una comensal usa su celular junto al código QR de la mesa"
              className={styles.imagen}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* NavPublico y FooterPublico enlazan a estos id. Abrir /#como-funciona desplaza la página hasta esta sección. */}
      <section id="como-funciona" className={styles.comoFunciona}>
        <span className={styles.etiqueta}>CÓMO FUNCIONA</span>
        <h2>Tres pasos y ya estás comiendo</h2>
        <p className={styles.subtitulo}>
          Sin descargar nada. El QR de la mesa abre CowPay en tu navegador o
          aplicación móvil y desde ahí haces todo.
        </p>

        {/* La portada entrega número, título y texto a PasosParaUsarCowpay. El componente repite el mismo diseño con contenido distinto. */}
        <div className={stylesPasos.pasos}>
          <PasosParaUsarCowpay
            numero={1}
            titulo="Escanea el QR"
            texto="Cada mesa tiene su propio código. Al escanearlo, CowPay ya sabe en qué restaurante estás y en qué mesa te sentaste. No tienes que escribir nada."
          />
          <PasosParaUsarCowpay
            numero={2}
            titulo="Pide y disfruta"
            texto="Ves el menú con fotos, precios y lo que está agotado hoy. Escoges, agregas observaciones para la cocina y el pedido entra directo. Puedes seguir en vivo cómo va."
          />
          <PasosParaUsarCowpay
            numero={3}
            titulo="Paga o divide"
            texto="Cuando terminen, cada quien paga lo que consumió, en partes iguales o por el monto que ustedes definan. Con tarjeta, Nequi, PSE o efectivo."
          />
        </div>
      </section>

      <section id="para-comensales" className={styles.paracomensales}>
        <span className={styles.para}>PARA COMENSALES</span>
        <h2>Lo que puedes hacer con tu cuenta</h2>
        <p>
          Pedir no necesita cuenta. La cuenta te sirve para lo que pasa antes y
          después de la mesa.
        </p>

        <div className={styles.comensales}>
          <div className={styles.dividirsinpelear}>
            <h3>Divide sin pelear</h3>
            <p>
              Por consumo, en partes iguales, por porcentaje o monto manual. Las
              partes siempre suman exactamente el total de la mesa.
            </p>
          </div>

          <div className={styles.reseñasvalen}>
            <h3>Reseñas que valen</h3>
            <p>
              Solo puede reseñar quien consumió y pagó allí. Se publican
              anónimas, así que nadie se siente vigilado.
            </p>
          </div>

          <div className={styles.todohistorial}>
            <h3>Todo tu historial</h3>
            <p>
              Cada visita queda con su recibo descargable, lo que pediste y
              cuánto pagaste. Útil cuando toca reportar gastos.
            </p>
          </div>

          <div className={styles.tufavorito}>
            <h3>Tus favoritos a la mano</h3>
            <p>
              Guarda los restaurantes que te gustan y vuelve a pedir lo mismo en
              dos toques.
            </p>
          </div>

          <div className={styles.amigosguardados}>
            <h3>Amigos guardados</h3>
            <p>
              Los que siempre comen contigo quedan listos para asignarles su
              parte sin escribir nombres cada vez.
            </p>
          </div>

          <div className={styles.avisospedido}>
            <h3>Avisos de tu pedido</h3>
            <p>
              Te decimos cuándo entró a cocina, cuándo está listo y cuándo se
              aprobó tu pago.
            </p>
          </div>
        </div>
      </section>

      <section id="para-restaurantes" className={styles.pararestaurantes}>
        <div className={styles.prestaurantes}>
          <h4>PARA RESTAURANTES</h4>
        </div>

        <div className={styles.restaurantetitulo}>
          <h2>Menos filas en caja, más mesas atendidas.</h2>
          <p>
            Tus clientes piden y pagan desde su celular. Tú recibes los pedidos
            directo en cocina, cobras más rápido y dejas de imprimir cartas cada
            vez que cambias un precio.
          </p>
          <ul>
            <li>✓ Menú digital que actualizas tú mismo, sin reimprimir nada</li>
            <li>✓ Los pedidos entran directo a la pantalla de cocina</li>
            <li>✓ La cuenta se divide sola: el mesero no hace cálculos</li>
            <li>✓ Reseñas verificadas de gente que sí comió en tu local</li>
          </ul>
        </div>

        <div className={styles.verplanes}>
          <a href="#planes" className={styles.boton}>
            <ArrowRight size={16} />
            Ver planes
          </a>
        </div>

        <div className={styles.paraimagen}>
          <img
            src="/media/publico/pararestaurantes.png"
            alt="Personas tomando algo"
          />
          <img
            src="/media/publico/pararestaurantes1.png"
            alt="Personas en un restaurante"
          />
          <img
            src="/media/publico/pararestaurantes3.png"
            alt="Personas viendo una pantalla"
          />
        </div>
      </section>

      <section
        id="planes"
        className={styles.planes}
        aria-labelledby="titulo-planes"
      >
        <h2 id="titulo-planes">Planes para restaurantes</h2>

        <div className={styles.grillaPlanes}>
          <div className={styles.plan}>
            <h3>Básico</h3>
            <p>Para empezar con una sede.</p>
            <dl className={styles.capacidadPlan}>
              <div>
                <dt>Mesas con QR</dt>
                <dd>Hasta 15</dd>
              </div>
              <div>
                <dt>Sedes</dt>
                <dd>1</dd>
              </div>
              <div>
                <dt>Usuarios del panel</dt>
                <dd>2</dd>
              </div>
            </dl>
            <ul>
              <li>Reportes básicos de ventas</li>
              <li>Presencia en el directorio</li>
              <li>Soporte por correo</li>
              <li>Guías en video para tu equipo</li>
            </ul>
          </div>

          <div className={styles.planPro}>
            <h3>Pro</h3>
            <p>Para equipos en crecimiento.</p>
            <dl className={styles.capacidadPlan}>
              <div>
                <dt>Mesas con QR</dt>
                <dd>Ilimitadas</dd>
              </div>
              <div>
                <dt>Sedes</dt>
                <dd>1</dd>
              </div>
              <div>
                <dt>Usuarios del panel</dt>
                <dd>10</dd>
              </div>
            </dl>
            <ul>
              <li>Reportes avanzados y permisos por rol</li>
              <li>Lugar destacado en el directorio</li>
              <li>Soporte por correo y chat</li>
              <li>Una sesión de capacitación en vivo</li>
            </ul>
          </div>

          <div className={styles.plan}>
            <h3>Empresarial</h3>
            <p>Para gestionar varias sedes.</p>
            <dl className={styles.capacidadPlan}>
              <div>
                <dt>Mesas con QR</dt>
                <dd>Ilimitadas</dd>
              </div>
              <div>
                <dt>Sedes</dt>
                <dd>Ilimitadas</dd>
              </div>
              <div>
                <dt>Usuarios del panel</dt>
                <dd>Ilimitados</dd>
              </div>
            </dl>
            <ul>
              <li>
                Conexión con tu sistema de caja, reportes y permisos a la medida
              </li>
              <li>Lugar destacado en el directorio</li>
              <li>Soporte dedicado 24/7</li>
              <li>Capacitación presencial</li>
            </ul>
          </div>
        </div>

        <p className={styles.incluidoPlanes}>
          <strong>Incluido en todos los planes</strong>
          Menú digital editable, pedidos a cocina, división de cuenta, pagos con
          tarjeta, Nequi y PSE, y reseñas verificadas.
        </p>

        <div className={styles.masplanes} hidden>
          <p>
            <strong>Locales y equipo.</strong> Cada sede es un local del
            restaurante. Los usuarios del panel son las personas de tu equipo
            que pueden gestionarlo desde CowPay.
          </p>
          <p>
            <strong>Sistema de caja.</strong> El plan Empresarial contempla
            conectar CowPay con la caja que ya usa tu restaurante.
          </p>
        </div>

        <button
          type="button"
          className={styles.vermas}
          onClick={verMas}
          aria-expanded="false"
        >
          Ver más
        </button>
      </section>

      {/* Estas tarjetas están escritas aquí con imágenes del proyecto. La página independiente /restaurantes aún es provisional. */}
      <section id="restaurantes" className={styles.destacados}>
        <span className={styles.etiquetaDirectorio}>DIRECTORIO</span>
        <h2>Restaurantes destacados</h2>
        <div className={styles.grillaDestacados}>
          <div className={styles.tarjeta}>
            <img src="/media/publico/frisby.png" alt="Frisby" />
            <h3>Frisby</h3>
            <p>Colombiana · Cra 3, Ibagué, Tolima</p>
            <p>★ 4,4 (1.162 reseñas)</p>
          </div>

          <div className={styles.tarjeta}>
            <img src="/media/publico/restaurante1.png" alt="Arepique" />
            <h3>Arepique</h3>
            <p>Desayunos · Chía · La Balsa</p>
            <p>★ 4,5 (54 reseñas)</p>
          </div>

          <div className={styles.tarjeta}>
            <img src="/media/publico/cafecentral.png" alt="Café Central" />
            <h3>Café Central</h3>
            <p>Cafetería · Cajicá</p>
            <p>★ 4,8 (120 reseñas)</p>
          </div>

          <div className={styles.tarjeta}>
            <img src="/media/publico/restaurant.png" alt="Restaurant" />
            <h3>Restaurant</h3>
            <p>Parrilla · Chía · Norte</p>
            <p>★ 4,6 (73 reseñas)</p>
          </div>
        </div>
      </section>

      <section className={styles.testimonios}>
        <span className={styles.etiquetaTestimonios}>TESTIMONIOS</span>
        <h2>Lo que dicen de CowPay</h2>

        <div className={styles.grillaTestimonios}>
          <div className={styles.testimonio}>
            <p className={styles.estrellas}>★★★★★</p>
            <p className={styles.frase}>
              Fuimos seis y cada quien pagó lo suyo en menos de dos minutos.
              Antes eso era una discusión de veinte.
            </p>
            <div className={styles.autor}>
              <div className={styles.avatar}>L</div>
              <div>
                <strong>Laura Méndez</strong>
                <span>Comensal desde Chía</span>
              </div>
            </div>
          </div>

          <div className={styles.testimonio}>
            <p className={styles.estrellas}>★★★★★</p>
            <p className={styles.frase}>
              Dejé de imprimir cartas. Cambio un precio y en la mesa ya sale
              actualizado. Solo eso me pagó el plan.
            </p>
            <div className={styles.autor}>
              <div className={styles.avatar}>P</div>
              <div>
                <strong>Pedro Ramírez</strong>
                <span>Don Pepe Burger</span>
              </div>
            </div>
          </div>

          <div className={styles.testimonio}>
            <p className={styles.estrellas}>★★★★★</p>
            <p className={styles.frase}>
              Los meseros ya no cargan la calculadora. Se dedican a atender y la
              caja se destapó.
            </p>
            <div className={styles.autor}>
              <div className={styles.avatar}>C</div>
              <div>
                <strong>Camila Ortiz</strong>
                <span>La Esquina Pizza</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="preguntas-frecuentes" className={styles.preguntasfrecuentes}>
        <section className={styles.titulofre}>
          <h2>PREGUNTAS FRECUENTES</h2>
          <p>Lo que más nos preguntan</p>
        </section>

        {/* El nombre compartido agrupa las preguntas para que solo una quede abierta. */}
        <details className={styles.pregunta} name="preguntas-portada">
          <summary>
            ¿Necesito descargar una aplicación?
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>
            No. El QR de la mesa abre CowPay en el navegador de tu celular.
            Funciona igual en Android y en iPhone.
          </p>
        </details>

        <details className={styles.pregunta} name="preguntas-portada">
          <summary>
            ¿Tengo que crear cuenta para pedir?
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>
            No. Puedes pagar como invitado. Crear cuenta te da historial,
            métodos de pago guardados y acceso a promociones y demás funciones.
          </p>
        </details>

        <details className={styles.pregunta} name="preguntas-portada">
          <summary>
            ¿Cómo se divide la cuenta?
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>
            Equitativamente, por ítems, individual o que uno pague todo. Se
            calcula automático.
          </p>
        </details>

        <details className={styles.pregunta} name="preguntas-portada">
          <summary>
            ¿Es seguro pagar por ahí?
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>
            Sí. Encriptamos tus datos, usamos procesadores certificados
            (Stripe/Adyen), protegemos contra fraude y cumplimos regulaciones de
            la DIAN y Superfinanciera.
          </p>
        </details>

        <a href="/preguntas-frecuentes">Ver todas las preguntas</a>
      </section>

      {/* El botón de esta sección es un enlace a /registro, donde arranca el flujo de creación de cuenta. */}
      <section className={styles.listoesperar}>
        <div className={styles.esperarcuenta}>
          <h2>¿Listo para no volver a esperar la cuenta?</h2>
        </div>

        <p>
          Crear tu cuenta es gratis y toma menos de un minuto. Si tienes un
          restaurante, escríbenos y te mostramos cómo funciona.
        </p>

        <div className={styles.botonverde}>
          <a href="/registro">Crear cuenta gratis</a>
        </div>

        <div className={styles.botonrestaurante}>
          <a href="/para-restaurantes">Soy un restaurante</a>
        </div>
      </section>
    </main>
  );
}
