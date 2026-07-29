type ContentCard = {
  icon: string;
  title: string;
  text: string;
  items?: string[];
};

type SubpageProps = {
  active: "nosotros" | "servicios" | "soluciones";
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  cards: ContentCard[];
  secondaryTitle: string;
  secondaryText: string;
  secondaryItems: string[];
  secondaryId?: string;
};

const navigation = [
  ["Inicio", "/"],
  ["Nosotros", "/nosotros"],
  ["Servicios", "/servicios"],
  ["Soluciones", "/soluciones"],
  ["Industrias", "/soluciones#industrias"],
  ["Contacto", "/#contacto"],
];

export default function Subpage({
  active,
  eyebrow,
  title,
  accent,
  intro,
  cards,
  secondaryTitle,
  secondaryText,
  secondaryItems,
  secondaryId,
}: SubpageProps) {
  return (
    <main className="subpage">
      <header className="site-header subpage-header">
        <a className="logo-button" href="/" aria-label="Volver al inicio">
          <span className="logo-crop"><img src="/jcb-development.png" alt="JCB Development" /></span>
        </a>
        <nav className="main-nav subpage-nav">
          {navigation.map(([label, href]) => (
            <a key={label} href={href} className={href.includes(active) ? "active" : ""}>{label}</a>
          ))}
        </nav>
        <a className="outline-quote" href="/#contacto">Cotizar ahora <span>→</span></a>
      </header>
      <nav className="subpage-mobile-nav" aria-label="Navegación de secciones">
        {navigation.slice(0, 4).map(([label, href]) => (
          <a key={label} href={href} className={href.includes(active) ? "active" : ""}>{label}</a>
        ))}
      </nav>

      <section className="subpage-hero">
        <div className="subpage-hero-shade" />
        <div className="subpage-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}<br /><strong>{accent}</strong></h1>
          <p>{intro}</p>
          <a className="primary subpage-action" href="/#contacto">Solicitar asesoramiento <b>→</b></a>
        </div>
      </section>

      <section className="subpage-content">
        <div className="section-head">
          <p className="eyebrow">Información general</p>
          <h2>Todo lo que necesitás para avanzar</h2>
          <span />
        </div>
        <div className="detail-grid">
          {cards.map((card) => (
            <article className="detail-card" key={card.title}>
              <i>{card.icon}</i>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {card.items && <ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </article>
          ))}
        </div>
      </section>

      <section className="subpage-secondary" id={secondaryId}>
        <div>
          <p className="eyebrow">Un servicio pensado para tu negocio</p>
          <h2>{secondaryTitle}</h2>
          <p>{secondaryText}</p>
          <ul>{secondaryItems.map((item) => <li key={item}>{item}</li>)}</ul>
          <a className="outline subpage-action" href="/#contacto">Hablar con un asesor <span>→</span></a>
        </div>
        <div className="subpage-map" aria-label="Red logística internacional" />
      </section>

      <section className="cta">
        <span className="headset">♧</span>
        <div><h3>¿Tenés un proyecto en mente?</h3><p>Analizamos tu operación y preparamos una propuesta a medida.</p></div>
        <a href="/#contacto">Cotizar ahora <span>→</span></a>
      </section>
      <footer>© 2026 JCB Development · Comercio internacional sin límites.</footer>
    </main>
  );
}
