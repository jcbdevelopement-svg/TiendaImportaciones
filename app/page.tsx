"use client";

import { FormEvent, useState } from "react";

const services = [
  { icon: "◇", title: "Importación\nde productos", text: "Gestionamos todo el proceso de importación para que recibas tus productos sin preocupaciones." },
  { icon: "▣", title: "Transporte\ninternacional", text: "Soluciones de transporte marítimo, aéreo y terrestre seguras, eficientes y adaptadas a tus necesidades." },
  { icon: "▤", title: "Gestión\naduanera", text: "Trámites aduaneros ágiles y cumplimiento normativo para evitar demoras y sobrecostos." },
  { icon: "⌕", title: "Búsqueda de\nproveedores", text: "Encontramos los mejores proveedores internacionales para tu negocio al mejor precio." },
];

const solutions = [
  { number: "01", title: "Analizamos tu necesidad", text: "Entendemos tu producto, volumen, origen y objetivos comerciales." },
  { number: "02", title: "Diseñamos la operación", text: "Armamos una estrategia integral de compra, logística y nacionalización." },
  { number: "03", title: "Gestionamos de punta a punta", text: "Coordinamos proveedores, transporte, documentación y aduana." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("No se pudo guardar");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <main>
      <header className="site-header">
        <button className="logo-button" onClick={() => goTo("inicio")} aria-label="JCB Development - Inicio">
          <span className="logo-crop"><img src="/jcb-development.png" alt="JCB Development" /></span>
        </button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          <button className="active" onClick={() => goTo("inicio")}>Inicio</button>
          <button onClick={() => goTo("nosotros")}>Nosotros</button>
          <button onClick={() => goTo("servicios")}>Servicios</button>
          <button onClick={() => goTo("soluciones")}>Soluciones</button>
          <button onClick={() => goTo("industrias")}>Industrias</button>
          <button onClick={() => goTo("contacto")}>Contacto</button>
        </nav>
        <button className="quote-header" onClick={() => setModalOpen(true)}><span>✧</span> Cotizar ahora <b>→</b></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">☰</button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="kicker">Comercio internacional sin límites</p>
          <h1>Conectamos mercados,<br /><strong>impulsamos negocios.</strong></h1>
          <p className="hero-lead">Soluciones integrales de importación para que tu empresa llegue más lejos.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => goTo("servicios")}><span>◇</span> Nuestros servicios</button>
            <button className="secondary-btn" onClick={() => setModalOpen(true)}><span>⌁</span> Cotizar ahora</button>
          </div>
        </div>
        <div className="slider-dots"><i /><i className="active" /><i /></div>
      </section>

      <section className="services" id="servicios">
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <span className="service-icon">{service.icon}</span>
              <div>
                <h3>{service.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                <p>{service.text}</p>
                <button onClick={() => goTo("soluciones")}>Ver más <span>→</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stats">
        <article><span className="stat-icon">◎</span><div><strong>+20</strong><small>Países conectados</small></div></article>
        <article><span className="stat-icon">▥</span><div><strong>+500</strong><small>Operaciones realizadas</small></div></article>
        <article><span className="stat-icon">♧</span><div><strong>+300</strong><small>Clientes satisfechos</small></div></article>
        <article><span className="stat-icon">◉</span><div><strong>+10</strong><small>Años de experiencia</small></div></article>
      </section>

      <section className="intro" id="soluciones">
        <p className="section-kicker">Soluciones a tu medida</p>
        <h2>Comercio internacional, simple y eficiente</h2>
        <p className="section-lead">En JCB Development brindamos soluciones personalizadas para cada etapa de tu operación de importación, asegurando eficiencia, transparencia y resultados.</p>
        <div className="solution-grid">
          {solutions.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="nosotros">
        <div className="about-visual">
          <img src="/jb-mark.png" alt="Isotipo JB" />
          <div className="purple-glow" />
        </div>
        <div className="about-copy">
          <p className="section-kicker">Quiénes somos</p>
          <h2>Tu socio estratégico<br />en cada operación.</h2>
          <p>Somos especialistas en comercio exterior con una mirada simple: transformar procesos complejos en oportunidades concretas para nuestros clientes.</p>
          <p>Nuestro equipo acompaña cada operación con experiencia, comunicación clara y una red internacional de socios confiables.</p>
          <div className="about-points">
            <span>✓ Atención personalizada</span>
            <span>✓ Seguimiento en tiempo real</span>
            <span>✓ Red global de proveedores</span>
            <span>✓ Cumplimiento normativo</span>
          </div>
        </div>
      </section>

      <section className="industries" id="industrias">
        <p className="section-kicker">Experiencia que se adapta</p>
        <h2>Soluciones para cada industria</h2>
        <div className="industry-grid">
          {[
            ["⚙", "Industria y maquinaria"],
            ["▦", "Tecnología y electrónica"],
            ["⌂", "Construcción y hogar"],
            ["✚", "Salud y equipamiento"],
            ["♢", "Textil y accesorios"],
            ["✦", "Consumo y retail"],
          ].map(([icon, name]) => <article key={name}><span>{icon}</span><strong>{name}</strong></article>)}
        </div>
      </section>

      <section className="cta" id="contacto">
        <div>
          <p className="section-kicker">Empecemos hoy</p>
          <h2>¿Tenés un proyecto de importación?</h2>
          <p>Contanos qué necesitás y nuestro equipo te prepara una propuesta a medida.</p>
        </div>
        <button onClick={() => setModalOpen(true)}>Solicitar cotización <span>→</span></button>
      </section>

      <footer>
        <div className="footer-logo"><span className="logo-crop"><img src="/jcb-development.png" alt="JCB Development" /></span><p>Conectamos mercados.<br />Impulsamos negocios.</p></div>
        <div><strong>Navegación</strong><a href="#nosotros">Nosotros</a><a href="#servicios">Servicios</a><a href="#soluciones">Soluciones</a><a href="#industrias">Industrias</a></div>
        <div><strong>Contacto</strong><a href="mailto:contacto@jcbdevelopment.com">contacto@jcbdevelopment.com</a><span>Buenos Aires, Argentina</span><span>Lun a Vie · 9 a 18 h</span></div>
        <div><strong>Seguinos</strong><a href="#">LinkedIn</a><a href="#">Instagram</a><a href="#">WhatsApp</a></div>
        <div className="footer-bottom"><span>© 2026 JCB Development. Todos los derechos reservados.</span><span>Privacidad · Términos</span></div>
      </footer>

      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setModalOpen(false)}>
          <div className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">
            <button className="close-modal" onClick={() => setModalOpen(false)} aria-label="Cerrar">×</button>
            <p className="section-kicker">Cotización personalizada</p>
            <h2 id="quote-title">Hablemos de tu proyecto</h2>
            <p>Completá tus datos y te contactamos para analizar la operación.</p>
            <form onSubmit={submit}>
              <label>Nombre y apellido<input name="name" required placeholder="Tu nombre" /></label>
              <label>Empresa<input name="company" placeholder="Nombre de la empresa" /></label>
              <div className="form-row">
                <label>Email<input name="email" type="email" required placeholder="nombre@empresa.com" /></label>
                <label>Teléfono<input name="phone" required placeholder="+54 9..." /></label>
              </div>
              <label>¿Qué necesitás importar?<textarea name="message" required placeholder="Producto, cantidad, país de origen..." rows={4} /></label>
              <button className="submit-btn" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Enviando..." : "Enviar consulta →"}
              </button>
              {status === "success" && <p className="form-status success">¡Gracias! Recibimos tu consulta correctamente.</p>}
              {status === "error" && <p className="form-status error">No pudimos enviar la consulta. Revisá la configuración de Supabase.</p>}
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
