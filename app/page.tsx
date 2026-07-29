"use client";

import { FormEvent, useState } from "react";

const services = [
  ["◇", "Importación\nde productos", "Gestionamos todo el proceso de importación para que recibas tus productos sin preocupaciones."],
  ["▣", "Transporte\ninternacional", "Soluciones de transporte marítimo, aéreo y terrestre seguras, eficientes y adaptadas a tus necesidades."],
  ["▤", "Gestión\naduanera", "Trámites aduaneros ágiles y cumplimiento normativo para evitar demoras y sobrecostos."],
  ["⌕", "Búsqueda de\nproveedores", "Encontramos los mejores proveedores internacionales para tu negocio al mejor precio."],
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
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (!response.ok) throw new Error();
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <main>
      <header className="site-header">
        <button className="logo-button" onClick={() => goTo("inicio")} aria-label="JCB Development">
          <span className="logo-crop"><img src="/jcb-development.png" alt="JCB Development" /></span>
        </button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          {[
            ["Inicio", "inicio"], ["Nosotros", "nosotros"], ["Servicios", "servicios"],
            ["Soluciones", "nosotros"], ["Industrias", "servicios"], ["Contacto", "contacto"],
          ].map(([label,id], index) => <button key={label} className={index === 0 ? "active" : ""} onClick={() => goTo(id)}>{label}</button>)}
        </nav>
        <button className="outline-quote" onClick={() => setModalOpen(true)}>Cotizar ahora <span>→</span></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">☰</button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Soluciones de importación</p>
          <h1>Conectamos<br />mercados.<br /><strong>Impulsamos<br />negocios.</strong></h1>
          <p className="hero-text">Soluciones integrales de importación para que tu empresa llegue más lejos, de forma eficiente, segura y rentable.</p>
          <div className="hero-actions">
            <button className="primary" onClick={() => goTo("servicios")}><span>◇</span> Nuestros servicios <b>→</b></button>
            <button className="outline" onClick={() => setModalOpen(true)}><span>⌁</span> Cotizar ahora <b>→</b></button>
          </div>
        </div>
        <div className="stats">
          <article><i>◎</i><div><strong>+20</strong><small>Países conectados</small></div></article>
          <article><i>▥</i><div><strong>+500</strong><small>Operaciones realizadas</small></div></article>
          <article><i>♧</i><div><strong>+300</strong><small>Clientes satisfechos</small></div></article>
          <article><i>◉</i><div><strong>+10</strong><small>Años de experiencia</small></div></article>
        </div>
      </section>

      <section className="services" id="servicios">
        <div className="section-head">
          <p className="eyebrow">Lo que hacemos</p>
          <h2>Servicios que impulsan tu negocio</h2>
          <span />
        </div>
        <div className="service-grid">
          {services.map(([icon,title,text]) => (
            <article className="service-card" key={title}>
              <i>{icon}</i>
              <h3>{title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
              <p>{text}</p>
              <button onClick={() => goTo("nosotros")}>Ver más <span>→</span></button>
            </article>
          ))}
        </div>
      </section>

      <section className="strategy" id="nosotros">
        <div className="strategy-copy">
          <p className="eyebrow">¿Por qué elegirnos?</p>
          <h2>Tu aliado estratégico<br />en comercio internacional</h2>
          <p>En JCB Development brindamos soluciones personalizadas para cada etapa de tu operación de importación, asegurando eficiencia, transparencia y resultados.</p>
          <ul>
            <li>Asesoramiento personalizado</li>
            <li>Red global de agentes y aliados</li>
            <li>Procesos eficientes y transparentes</li>
            <li>Compromiso con la calidad y el cumplimiento</li>
          </ul>
          <button className="outline" onClick={() => goTo("contacto")}>Conocé más sobre nosotros <span>→</span></button>
        </div>
        <div className="world-network" aria-label="Red internacional de operaciones">
          <div className="globe-grid" />
          <span className="node n1" /><span className="node n2" /><span className="node n3" /><span className="node n4" /><span className="node n5" /><span className="node n6" /><span className="node n7" />
          <i className="arc a1" /><i className="arc a2" /><i className="arc a3" /><i className="arc a4" />
        </div>
      </section>

      <section className="partners">
        <p className="eyebrow">Nuestros aliados</p>
        <div><strong>✦ MAERSK</strong><strong>MSC</strong><strong>◀ Hapag-Lloyd</strong><strong>DHL</strong><strong>◎ COSCO<br /><small>SHIPPING</small></strong></div>
      </section>

      <section className="cta" id="contacto">
        <span className="headset">♧</span>
        <div><h3>¿Tenés un proyecto en mente?</h3><p>Hablemos y llevemos tu negocio al siguiente nivel.</p></div>
        <button onClick={() => setModalOpen(true)}>Cotizar ahora <span>→</span></button>
      </section>

      <footer>© 2026 JCB Development · Comercio internacional sin límites.</footer>

      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModalOpen(false)}>
          <div className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">
            <button className="close" onClick={() => setModalOpen(false)} aria-label="Cerrar">×</button>
            <p className="eyebrow">Cotización personalizada</p>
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
              <button className="submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Enviando..." : "Enviar consulta →"}</button>
              {status === "success" && <p className="form-status success">¡Gracias! Recibimos tu consulta.</p>}
              {status === "error" && <p className="form-status error">No pudimos enviarla. Revisá la tabla de Supabase.</p>}
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
