// ===== Book detail page — Estrategia digital =====
// Single-book template. Reuses Header / Footer / Newsletter / CookieBanner
// from components.jsx. Visual: portada flotante con sombra, retailers como
// wordmarks (sin recrear logos), TOC numerado simple, rejilla de "más libros"
// a 4 columnas.

const BOOK = {
  id: "estrategia-digital",
  // Reusamos una portada existente; el subtítulo es el que importa.
  cover: "brand/book-decisiones.jpg",
  category: "Libro",
  title: "Estrategia digital",
  subtitle: "Cómo diseñar ventajas competitivas en la era digital",
  lede: "Un enfoque sistemático para entender el cambio, tomar mejores decisiones y ejecutar con foco en un juego donde la tecnología redefine las reglas a cada paso.",
  year: "2022",
  pages: "272",
  format: "Papel y digital",
  publisher: "Profit Editorial",
};

// Retailers — wordmarks tipográficos (no son logos reales)
const RETAILERS = [
  {
    name: "Amazon",
    wm: <span className="bd-buy-wordmark"><span className="wm-text lowercase">amazon</span></span>,
    href: "#",
  },
  {
    name: "Casa del Libro",
    wm: (
      <span className="bd-buy-wordmark">
        <span className="wm-square">C</span>
        <span className="wm-text" style={{fontSize:"15px"}}>Casa del Libro</span>
      </span>
    ),
    href: "#",
  },
  {
    name: "El Corte Inglés",
    wm: (
      <span className="bd-buy-wordmark">
        <span className="wm-script">El Corte Inglés</span>
      </span>
    ),
    href: "#",
  },
];

// Ideas clave — 4 proposiciones cortas
const IDEAS = [
  {
    ic: I.decisions,
    title: "Las reglas de la competencia han cambiado.",
    desc: "Los modelos tradicionales ya no son suficientes.",
  },
  {
    ic: I.spark,
    title: "La tecnología es un medio, no un fin.",
    desc: "El valor surge cuando mejora decisiones y ejecución.",
  },
  {
    ic: I.culture,
    title: "La ventaja está en aprender más rápido.",
    desc: "Las organizaciones que aprenden sistemáticamente ganan.",
  },
  {
    ic: I.brain,
    title: "Estrategia y datos deben trabajar juntos.",
    desc: "Sin estrategia, los datos no generan impacto.",
  },
];

// Contenido — 8 capítulos
const TOC = [
  { t: "Un nuevo entorno competitivo" },
  { t: "Tecnología: del hype al valor real" },
  { t: "Modelos de negocio en la era digital" },
  { t: "Datos, información y decisiones" },
  { t: "Organización y cultura para el cambio" },
  { t: "Ejecución estratégica y métricas" },
  { t: "Casos reales: lo que funciona y por qué" },
  { t: "Hacia una ventaja sostenible" },
];

// Related books (4)
const RELATED = [
  {
    id: "data",
    cover: "brand/book-data.jpg",
    title: "Construir con datos",
    lede: "Un marco práctico para convertir datos en decisiones que generan impacto.",
  },
  {
    id: "iaxwork",
    cover: "brand/book-iaxwork.jpg",
    title: "IA aplicada",
    lede: "De la teoría a la práctica. Cómo aplicar inteligencia artificial para resolver problemas reales.",
  },
  {
    id: "decisiones",
    cover: "brand/book-decisiones.jpg",
    title: "El trabajo reinventado",
    lede: "Una mirada humanista sobre cómo la tecnología está cambiando el trabajo y lo que realmente importa.",
  },
  {
    id: "poold",
    cover: "brand/book-poold.jpg",
    title: "Decisiones basadas en datos",
    lede: "Cómo construir sistemas de decisión que conviertan información en mejores resultados.",
  },
];

// --- Breadcrumbs ---
function BookBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <a href="Books.html">Libros</a>
      <span className="sep">›</span>
      <span aria-current="page">{BOOK.title}</span>
    </nav>
  );
}

// --- Hero (cover · text · buy) ---
function BookHero() {
  return (
    <section className="bd-hero">
      <div className="container bd-hero-grid">
        {/* Left: cover */}
        <div className="bd-cover-wrap">
          <div className="bd-cover-frame">
            <img src={BOOK.cover} alt={`Portada: ${BOOK.title}`}/>
          </div>
        </div>

        {/* Center: title + meta */}
        <div className="bd-text">
          <span className="bd-eyebrow">{BOOK.category.toUpperCase()}</span>
          <h1 className="bd-title">{BOOK.title}</h1>
          <p className="bd-subtitle">{BOOK.subtitle}</p>
          <p className="bd-lede">{BOOK.lede}</p>

          <div className="bd-meta">
            <div>
              <span className="bd-meta-ic">{I.cal}</span>
              <span className="bd-meta-val">{BOOK.year}</span>
              <span className="bd-meta-lbl">Año de publicación</span>
            </div>
            <div>
              <span className="bd-meta-ic">{I.bookSingle}</span>
              <span className="bd-meta-val">{BOOK.pages}</span>
              <span className="bd-meta-lbl">Páginas</span>
            </div>
            <div>
              <span className="bd-meta-ic">{I.doc}</span>
              <span className="bd-meta-val is-text">{BOOK.format}</span>
              <span className="bd-meta-lbl">Formato</span>
            </div>
          </div>
        </div>

        {/* Right: buy + quote */}
        <aside aria-labelledby="bd-buy-title">
          <div className="bd-buy">
            <div className="bd-buy-head">
              <h3 id="bd-buy-title">Disponible en</h3>
            </div>
            {RETAILERS.map(r => (
              <a key={r.name} href={r.href} className="bd-buy-row" aria-label={`Comprar en ${r.name}`}>
                {r.wm}
                <span className="bd-buy-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </span>
              </a>
            ))}
            <p className="bd-buy-foot">y principales <strong>librerías</strong></p>
          </div>
        </aside>
      </div>
    </section>
  );
}

// --- About + image ---
function BookAbout() {
  return (
    <section className="bd-section first">
      <div className="container">
        <div className="bd-about-grid">
          <div>
            <h2 className="bd-section-title">Sobre el libro</h2>
            <div className="bd-about-body">
              <p>
                La transformación digital no va de herramientas. Va de decisiones.
                Este libro ofrece un marco práctico para entender cómo la tecnología
                crea nuevas reglas, cómo cambian las ventajas competitivas y qué deben
                hacer las organizaciones para generar valor sostenible.
              </p>
              <p>
                Con ejemplos reales, modelos aplicables y una visión clara,
                <em> Estrategia digital </em>
                es una guía para líderes, equipos y profesionales que quieren pasar del
                diagnóstico a la acción.
              </p>
            </div>
          </div>

          <figure className="bd-about-image" aria-label="Fachada de cristal — placeholder editorial">
            <div className="bd-glass"/>
            <div className="bd-glass-2"/>
            <div className="bd-image-tag">
              <span className="type">Fotografía editorial</span>
              <span className="cap">P. 86 · ED · 2022</span>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

// --- Ideas + TOC ---
function IdeasAndToc() {
  return (
    <section className="bd-section">
      <div className="container">
        <div className="bd-twocol">
          {/* Ideas clave */}
          <div>
            <h2 className="bd-section-title">Ideas clave</h2>
            <div className="bd-ideas">
              {IDEAS.map((it, i) => (
                <div key={i} className="bd-idea">
                  <span className="bd-idea-ic" aria-hidden="true">{it.ic}</span>
                  <div className="bd-idea-body">
                    <p className="bd-idea-title">{it.title}</p>
                    <p className="bd-idea-desc">{it.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contenido */}
          <div>
            <h2 className="bd-section-title">Contenido</h2>
            <div className="bd-toc">
              <ol className="bd-toc-list">
                {TOC.map((c, i) => (
                  <li key={i}>
                    <span className="bd-toc-num">{i+1}</span>
                    <span className="bd-toc-title">{c.t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Edición digital (suscripción de pago) ---
function BookDigital() {
  return (
    <section className="bd-section bd-digital">
      <div className="container">
        <div className="bd-digital-card">
          <div className="bd-digital-main">
            <span className="bd-digital-eyebrow">
              <span className="bd-digital-lock" aria-hidden="true">{I.lock}</span>
              Edición digital
            </span>
            <h2 className="bd-digital-title">
              Lee <em>{BOOK.title}</em> al completo, en digital
            </h2>
            <p className="bd-digital-lede">
              La versión digital del libro está disponible para
              {" "}<strong>suscriptores de pago</strong>. Léelo dentro de TITONET,
              sin descargas y siempre actualizado, junto con el resto de la biblioteca.
            </p>
          </div>
          <div className="bd-digital-actions">
            <a href="Acceso.html" className="btn-primary bd-digital-cta">
              Hazte suscriptor {I.arrow}
            </a>
            <a href="#login" className="arrow-link light bd-digital-have">
              Ya soy suscriptor {I.arrow}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Related books ---
function MoreBooks() {
  return (
    <section className="bd-section">
      <div className="container">
        <div className="bd-more-head">
          <h2 className="bd-section-title" style={{margin:0}}>Más libros del autor</h2>
          <a href="Books.html" className="bd-more-link">Ver todos los libros {I.arrow}</a>
        </div>
        <div className="bd-more-grid">
          {RELATED.map(b => (
            <article key={b.id} className="bd-more-card">
              <a href="#" className="cover" aria-label={`Ver libro: ${b.title}`}>
                <img src={b.cover} alt={`Portada: ${b.title}`} loading="lazy"/>
              </a>
              <div className="body">
                <h3 className="title">{b.title}</h3>
                <p className="lede">{b.lede}</p>
                <a href="#" className="link" aria-label={`Ver libro: ${b.title}`}>
                  <span>Ver libro</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== App =====
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "blanco",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#2F5FA7",
  "showQuote": true,
  "showAboutImage": true
}/*EDITMODE-END*/;

const PALETTES = {
  arena:   { bg:"#F2EDE6", bgSoft:"#EAE3D6", paper:"#FAFAF8", rule:"#DCD5C5", rule2:"#E5E7EB" },
  blanco:  { bg:"#FAFAF8", bgSoft:"#F2EDE6", paper:"#FFFFFF", rule:"#E5E7EB", rule2:"#EFEFEF" },
  azul:    { bg:"#EAF1F8", bgSoft:"#D6E4F2", paper:"#FFFFFF", rule:"#C8D6E6", rule2:"#DDE6F0" },
  gris:    { bg:"#F1F2F4", bgSoft:"#E5E7EB", paper:"#FFFFFF", rule:"#D6D8DD", rule2:"#E5E7EB" },
};

function App() {
  const t = useTweaks(TWEAK_DEFAULTS);
  useScrolledHeader();

  React.useEffect(() => {
    const root = document.documentElement;
    const p = PALETTES[t.palette] || PALETTES.blanco;
    root.style.setProperty("--bg", p.bg);
    root.style.setProperty("--bg-soft", p.bgSoft);
    root.style.setProperty("--paper", p.paper);
    root.style.setProperty("--rule", p.rule);
    root.style.setProperty("--rule-2", p.rule2);
    root.style.setProperty("--serif", `"${t.headlineFont}", Georgia, serif`);
    root.style.setProperty("--sans", `"${t.uiFont}", "Helvetica Neue", Arial, sans-serif`);
    root.style.setProperty("--amber-2", t.accent);
  }, [t.palette, t.headlineFont, t.uiFont, t.accent]);

  return (
    <React.Fragment>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <Header/>
      <BookBreadcrumbs/>
      <main id="main">
        <BookHero/>
        {t.showAboutImage && <BookAbout/>}
        <IdeasAndToc/>
        <BookDigital/>
        <MoreBooks/>
      </main>
      <Newsletter/>
      <Footer/>
      <CookieBanner/>

      <TweaksPanel title="Tweaks" defaultPosition={{right:24, bottom:24}}>
        <TweakSection label="Paleta">
          <TweakRadio
            value={t.palette}
            onChange={v => t.setTweak("palette", v)}
            options={[
              {value:"blanco", label:"Blanco"},
              {value:"arena",  label:"Arena"},
              {value:"azul",   label:"Azul"},
              {value:"gris",   label:"Gris"},
            ]}
          />
        </TweakSection>
        <TweakSection label="Acento">
          <TweakColor
            value={t.accent}
            onChange={v => t.setTweak("accent", v)}
            options={["#2F5FA7","#0B1D3A","#FFC72C","#E5B016"]}
          />
        </TweakSection>
        <TweakSection label="Tipografía editorial">
          <TweakSelect
            value={t.headlineFont}
            onChange={v => t.setTweak("headlineFont", v)}
            options={["Merriweather","Source Serif 4","Lora"]}
          />
        </TweakSection>
        <TweakSection label="Tipografía UI">
          <TweakSelect
            value={t.uiFont}
            onChange={v => t.setTweak("uiFont", v)}
            options={["Inter","Manrope","DM Sans","Work Sans","IBM Plex Sans"]}
          />
        </TweakSection>
        <TweakSection label="Secciones">
          <TweakToggle
            label="Imagen en 'Sobre el libro'"
            value={t.showAboutImage}
            onChange={v => t.setTweak("showAboutImage", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
