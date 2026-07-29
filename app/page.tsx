"use client";

import { useMemo, useState } from "react";

const products = [
  { name: "Auriculares Pulse Pro", category: "Tecnología", price: 84900, old: 109900, badge: "Más vendido", icon: "◉", color: "violet" },
  { name: "Smartwatch Active S2", category: "Tecnología", price: 124500, old: 149900, badge: "Nuevo", icon: "⌚", color: "blue" },
  { name: "Lámpara Aura LED", category: "Hogar", price: 48900, old: 63900, badge: "Oferta", icon: "◐", color: "orange" },
  { name: "Mochila Urban Carry", category: "Accesorios", price: 67900, old: 79900, badge: "Últimas unidades", icon: "▣", color: "green" },
  { name: "Mini Proyector Beam", category: "Tecnología", price: 189900, old: 229900, badge: "Top", icon: "▰", color: "pink" },
  { name: "Botella Térmica Flow", category: "Lifestyle", price: 42900, old: 54900, badge: "Nuevo", icon: "♢", color: "cyan" },
];

const categories = [
  { name: "Tecnología", icon: "⌁", text: "Lo último para tu día a día" },
  { name: "Hogar", icon: "⌂", text: "Diseño y funcionalidad" },
  { name: "Accesorios", icon: "◇", text: "Detalles que hacen la diferencia" },
  { name: "Lifestyle", icon: "✦", text: "Productos para disfrutar más" },
];

function money(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [cart, setCart] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(
    () => category === "Todos" ? products : products.filter((product) => product.category === category),
    [category],
  );

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <div className="announcement">
        <span>✦ Envíos a todo el país</span>
        <span className="announcement-center">3 cuotas sin interés en productos seleccionados</span>
        <span>Compra 100% segura</span>
      </div>

      <header className="header">
        <button className="brand" onClick={() => goTo("inicio")} aria-label="Volver al inicio">
          <span className="brand-mark">N</span>
          <span>Nómada<span className="brand-dot">.</span></span>
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <button onClick={() => goTo("productos")}>Productos</button>
          <button onClick={() => goTo("categorias")}>Categorías</button>
          <button onClick={() => goTo("nosotros")}>Nosotros</button>
          <button onClick={() => goTo("faq")}>Preguntas frecuentes</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Buscar">⌕</button>
          <button className="cart-button" aria-label={`Carrito con ${cart} productos`}>
            ♧ <span>{cart}</span>
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">☰</button>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">Productos del mundo, cerca tuyo</p>
          <h1>Descubrí eso que<br />todavía no sabías<br />que necesitabas.</h1>
          <p className="hero-text">
            Seleccionamos productos originales, funcionales y con diseño.
            Importados especialmente para vos.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => goTo("productos")}>Ver productos <span>→</span></button>
            <button className="text-button" onClick={() => goTo("nosotros")}>Conocé nuestra historia ↗</button>
          </div>
          <div className="hero-proof">
            <div className="avatars"><span>MA</span><span>JP</span><span>LC</span></div>
            <div><strong>+2.500 clientes felices</strong><small>★ 4.9 en opiniones verificadas</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="product-stage">
            <span className="stage-label">NUEVO INGRESO</span>
            <div className="headphones">
              <span className="headband" />
              <span className="ear left" />
              <span className="ear right" />
            </div>
            <div className="stage-info">
              <div><small>SONIDO SIN LÍMITES</small><strong>Pulse Pro</strong></div>
              <button onClick={() => setCart(cart + 1)}>+</button>
            </div>
          </div>
          <div className="floating-note note-one"><span>✓</span><div><strong>Calidad verificada</strong><small>Probamos cada producto</small></div></div>
          <div className="floating-note note-two"><span>⚡</span><div><strong>Entrega rápida</strong><small>Despachamos en 24/48 hs</small></div></div>
        </div>
      </section>

      <section className="trust-strip">
        <article><span>▱</span><div><strong>Envíos a todo el país</strong><small>Seguimiento online</small></div></article>
        <article><span>♢</span><div><strong>Productos originales</strong><small>Calidad garantizada</small></div></article>
        <article><span>↺</span><div><strong>Cambios simples</strong><small>Hasta 30 días</small></div></article>
        <article><span>▣</span><div><strong>Pagá como quieras</strong><small>Tarjetas y transferencia</small></div></article>
      </section>

      <section className="section categories-section" id="categorias">
        <div className="section-heading">
          <div><p className="eyebrow">Explorá por categoría</p><h2>Encontrá tu próximo favorito.</h2></div>
          <button className="text-button" onClick={() => { setCategory("Todos"); goTo("productos"); }}>Ver todo el catálogo →</button>
        </div>
        <div className="category-grid">
          {categories.map((item) => (
            <button key={item.name} className="category-card" onClick={() => { setCategory(item.name); goTo("productos"); }}>
              <span className="category-icon">{item.icon}</span>
              <strong>{item.name}</strong>
              <small>{item.text}</small>
              <i>→</i>
            </button>
          ))}
        </div>
      </section>

      <section className="section products-section" id="productos">
        <div className="section-heading product-heading">
          <div><p className="eyebrow">Elegidos para vos</p><h2>Productos destacados.</h2></div>
          <div className="filters">
            {["Todos", "Tecnología", "Hogar", "Accesorios", "Lifestyle"].map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        </div>
        <div className="product-grid">
          {filtered.map((product) => (
            <article className="product-card" key={product.name}>
              <div className={`product-image ${product.color}`}>
                <span className="product-badge">{product.badge}</span>
                <button className="heart" aria-label={`Agregar ${product.name} a favoritos`}>♡</button>
                <span className="product-icon">{product.icon}</span>
                <button className="quick-add" onClick={() => setCart(cart + 1)}>Agregar al carrito</button>
              </div>
              <small>{product.category}</small>
              <h3>{product.name}</h3>
              <div className="price"><strong>{money(product.price)}</strong><del>{money(product.old)}</del></div>
              <p>3 cuotas sin interés</p>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="nosotros">
        <div className="story-art">
          <span className="stamp">DESDE<br /><strong>2021</strong></span>
          <div className="box box-one">NÓMADA</div>
          <div className="box box-two">FROM<br />EVERYWHERE</div>
          <div className="route">ARG · USA · CHINA · EUROPA</div>
        </div>
        <div className="story-copy">
          <p className="eyebrow">Nuestra historia</p>
          <h2>Traemos el mundo<br />un poco más cerca.</h2>
          <p>Nacimos de una obsesión: encontrar productos distintos, útiles y bien diseñados. Recorremos tendencias globales para seleccionar sólo lo que realmente vale la pena.</p>
          <p>Cada producto que llega a nuestra tienda fue elegido con intención, probado y respaldado por nuestro equipo.</p>
          <div className="stats">
            <div><strong>+120</strong><small>productos seleccionados</small></div>
            <div><strong>8</strong><small>países de origen</small></div>
            <div><strong>4.9</strong><small>calificación promedio</small></div>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div><p className="eyebrow">Antes de comprar</p><h2>Preguntas frecuentes.</h2><p>¿Te quedó alguna duda? Escribinos y te ayudamos a elegir.</p><a href="https://wa.me/5491100000000" target="_blank" rel="noreferrer" className="whatsapp">Hablar por WhatsApp ↗</a></div>
        <div className="faq-list">
          {[
            ["¿Los productos tienen garantía?", "Sí. Todos nuestros productos cuentan con garantía por fallas de fabricación y soporte posventa."],
            ["¿Cuánto tarda el envío?", "Despachamos dentro de las 24 a 48 horas hábiles. El plazo final depende de tu localidad."],
            ["¿Qué medios de pago aceptan?", "Podés pagar con tarjetas, transferencia bancaria o las opciones disponibles en el checkout."],
            ["¿Puedo cambiar un producto?", "Claro. Tenés hasta 30 días desde que recibís tu compra para solicitar un cambio."],
          ].map(([question, answer], index) => (
            <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      <section className="newsletter">
        <div><p className="eyebrow">Club Nómada</p><h2>Enterate antes que nadie.</h2><p>Nuevos ingresos, descuentos y hallazgos del mundo directo en tu mail.</p></div>
        <form onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="Tu mejor email" aria-label="Correo electrónico" required />
          <button type="submit">Quiero sumarme →</button>
        </form>
      </section>

      <footer>
        <div className="footer-main">
          <div className="footer-brand"><div className="brand"><span className="brand-mark">N</span><span>Nómada<span className="brand-dot">.</span></span></div><p>Productos del mundo,<br />seleccionados para vos.</p><div className="socials"><a href="#">ig</a><a href="#">tk</a><a href="#">f</a></div></div>
          <div><strong>Tienda</strong><a href="#productos">Todos los productos</a><a href="#productos">Nuevos ingresos</a><a href="#productos">Más vendidos</a><a href="#productos">Ofertas</a></div>
          <div><strong>Ayuda</strong><a href="#faq">Preguntas frecuentes</a><a href="#faq">Envíos</a><a href="#faq">Cambios y devoluciones</a><a href="#faq">Garantía</a></div>
          <div><strong>Nosotros</strong><a href="#nosotros">Nuestra historia</a><a href="#">Contacto</a><a href="#">Mayoristas</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Nómada. Todos los derechos reservados.</span><span>Defensa del consumidor · Términos y privacidad</span></div>
      </footer>
    </main>
  );
}
