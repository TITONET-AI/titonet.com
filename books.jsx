// ===== Books page — Libros =====
// Reuses Header, Footer, Newsletter, CookieBanner from components.jsx.
// Visual language: TITONET (arena bg, navy + amber, Merriweather/Inter, frame corners).

// --- Breadcrumbs ---
function BooksBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <span aria-current="page">Libros</span>
    </nav>
  );
}

// --- Books master data ---
const BOOKS = [
  {
    id: "iaxwork",
    cover: "brand/book-iaxwork.jpg",
    title: "IA x Work",
    subtitle: "Cómo la inteligencia artificial cambia tu trabajo",
    lede: "Una mirada práctica a cómo la IA generativa reconfigura tareas, equipos y carreras profesionales.",
    year: "2026",
    pages: "256",
    publisher: "Edición independiente",
    format: "Papel y digital",
    available: "Amazon, Casa del Libro y principales librerías",
    cta: "Ver libro en Amazon",
    featured: true,
    badge: "Más reciente",
  },
  {
    id: "poold",
    cover: "brand/book-poold.jpg",
    title: "Para qué quieres datos…",
    subtitle: "…si después no les haces caso",
    lede: "Un ebook práctico sobre cultura de datos en organizaciones que dicen estar guiadas por datos.",
    year: "2025",
    pages: "120",
    publisher: "Ebook · edición independiente",
    format: "Digital (PDF/ePub)",
    available: "Newsletter y Substack",
    cta: "Descargar ebook",
  },
  {
    id: "decisiones",
    cover: "brand/book-decisiones.jpg",
    title: "Decisiones x Datos",
    subtitle: "Cómo usar los datos para tomar buenas decisiones",
    lede: "Un marco de trabajo para convertir información en criterio y criterio en mejores decisiones.",
    year: "2024",
    pages: "272",
    publisher: "Profit Editorial",
    format: "Papel y digital",
    available: "Amazon, Casa del Libro",
    cta: "Ver libro",
  },
  {
    id: "data",
    cover: "brand/book-data.jpg",
    title: "Data",
    subtitle: "Cómo los datos transforman tu vida, tu empresa y la sociedad",
    lede: "Un recorrido por la economía de los datos y su impacto en personas, empresas y sociedad.",
    year: "2023",
    pages: "240",
    publisher: "Profit Editorial",
    format: "Papel y digital",
    available: "Amazon, Casa del Libro y FNAC",
    cta: "Ver libro",
  },
];

// --- Hero ---
function BookSpine({ index, total, book, tone }) {
  // Render a stylized book spine (no real cover photo) — four standing
  // books on a shelf, evoking the reference image without copying it.
  const TONES = [
    { bg: "linear-gradient(180deg, #0B1D3A 0%, #142D55 100%)", ink: "#FAFAF8", rule: "rgba(255,199,44,.55)" },
    { bg: "linear-gradient(180deg, #FAFAF8 0%, #EAE3D6 100%)", ink: "#0B1D3A", rule: "rgba(11,29,58,.35)", light: true },
    { bg: "linear-gradient(180deg, #D6E4F2 0%, #B7CCE4 100%)", ink: "#0B1D3A", rule: "rgba(11,29,58,.3)",  light: true },
    { bg: "linear-gradient(180deg, #2F5FA7 0%, #1F4585 100%)", ink: "#FAFAF8", rule: "rgba(255,199,44,.55)" },
  ];
  const t = TONES[tone % TONES.length];
  // Subtle vertical offset & lean so spines feel like leaning books
  const lean = (index - (total - 1) / 2) * 0.6; // degrees
  const drop = Math.abs(index - (total - 1) / 2) * 4; // px
  return (
    <div
      className={`bk-spine ${t.light ? "light" : ""}`}
      style={{
        background: t.bg,
        transform: `translateY(${drop}px) rotate(${lean}deg)`,
        borderTop: `3px solid ${t.rule}`,
        borderBottom: `3px solid ${t.rule}`,
      }}
    >
      <span className="bk-spine-top" style={{ borderColor: t.rule }}/>
      <span className="bk-spine-bottom" style={{ borderColor: t.rule }}/>
      <span className="bk-spine-title" style={{ color: t.ink }}>{book.title}</span>
      <span className="bk-spine-foot" style={{ color: t.ink, borderColor: t.rule }}>FDR · {book.year}</span>
    </div>
  );
}

function BooksHero() {
  return (
    <section className="bk-hero">
      <div className="container bk-hero-grid">
        <div className="bk-hero-text">
          <span className="eyebrow ac-eyebrow">Libros</span>
          <h1 className="h-display bk-title">
            Ideas que construyen<br/>
            <em>mejores decisiones.</em>
          </h1>
          <p className="bk-lede">
            Libros sobre estrategia digital, datos, inteligencia
            artificial y cómo la tecnología transforma la forma
            en que trabajamos y tomamos decisiones.
          </p>
          <span className="ac-rule"/>

          <div className="bk-hero-meta">
            <div>
              <span className="bk-meta-num">{BOOKS.length}</span>
              <span className="bk-meta-lbl">libros<br/>publicados</span>
            </div>
            <div>
              <span className="bk-meta-num">2023–26</span>
              <span className="bk-meta-lbl">arco<br/>editorial</span>
            </div>
            <div>
              <span className="bk-meta-num">3</span>
              <span className="bk-meta-lbl">temas:<br/>IA · Datos · Aprendizaje</span>
            </div>
          </div>
        </div>

        <div className="bk-hero-shelf has-img">
          <img className="bk-shelf-img" src="brand/books-notebook.png" alt="Cuaderno editorial con bocetos del sistema TITONET: la rejilla, escalas, conexiones y la mezcla de inteligencia humana + artificial."  loading="eager" decoding="async"/>
          <div className="bk-hero-shelf-tag">
            <span>Cuaderno editorial</span>
            <span className="mono">P. 200 · Titonet 8pt</span>
          </div>
          <div className="frame-corners">
            <span className="tl"/><span className="tr"/><span className="bl"/><span className="br"/>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Listing toolbar ---
function BooksToolbar({ sort, setSort }) {
  return (
    <div className="bk-toolbar">
      <h2 className="bk-listing-title">Mis libros</h2>
      <div className="bk-toolbar-right">
        <label className="bk-sort">
          <span>Ordenar por</span>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="recientes">Más recientes</option>
            <option value="antiguos">Más antiguos</option>
            <option value="alfa">A → Z</option>
          </select>
          <svg className="bk-sort-caret" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </label>
        <a href="#proximos" className="bk-pill">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="1" fill="none" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M3 9h18M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          Próximos lanzamientos
        </a>
      </div>
    </div>
  );
}

// --- Book card ---
function BookCard({ book }) {
  return (
    <article className="bk-card">
      <a href="Book.html" className="bk-card-cover" aria-label={`Ver libro: ${book.title}`}>
        <div className="bk-card-cover-inner">
          <img src={book.cover} alt={`Portada: ${book.title}`} loading="lazy"/>
        </div>
        <div className="bk-card-cover-frame">
          <span className="fc tl"/><span className="fc tr"/><span className="fc bl"/><span className="fc br"/>
        </div>
      </a>
      <div className="bk-card-body">
        <h3 className="bk-card-title">{book.title}</h3>
        <p className="bk-card-lede">{book.lede}</p>
        <div className="bk-card-meta">
          <span>{book.year}</span>
          <span className="dot">·</span>
          <span>{book.pages} páginas</span>
        </div>
        <a href="Book.html" className="article-link bk-card-link" aria-label={`Ver libro: ${book.title}`}>
          <span>Ver libro</span>
          <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
        </a>
      </div>
    </article>
  );
}

function BooksGrid({ sort }) {
  const ordered = React.useMemo(() => {
    const arr = [...BOOKS];
    if (sort === "recientes") arr.sort((a,b) => Number(b.year) - Number(a.year));
    else if (sort === "antiguos") arr.sort((a,b) => Number(a.year) - Number(b.year));
    else if (sort === "alfa") arr.sort((a,b) => a.title.localeCompare(b.title));
    return arr;
  }, [sort]);
  return (
    <div className="bk-grid">
      {ordered.map(b => <BookCard key={b.id} book={b}/>)}
    </div>
  );
}

function BooksListing() {
  const [sort, setSort] = React.useState("recientes");
  return (
    <section id="libros" className="container ac-section bk-listing">
      <BooksToolbar sort={sort} setSort={setSort}/>
      <BooksGrid sort={sort}/>
      <div className="bk-listing-foot">
        <button type="button" className="bk-ghost-btn">
          Ver todos los libros ({BOOKS.length}) {I.arrow}
        </button>
      </div>
    </section>
  );
}

// --- Upcoming books (cuaderno editorial) ---
const UPCOMING = [
  { cat:"DATA",    title:"Mydata",                     lede:"Tus datos personales como activo: quién los tiene, qué valen y cómo recuperar el control." },
  { cat:"DIGITAL", title:"Perfil ABC",                 lede:"Las tres áreas —Académico, Business y Comunidad— que definen un perfil profesional completo." },
  { cat:"DIGITAL", title:"Cultura digital",            lede:"Cómo la transformación digital cambia organizaciones, hábitos y formas de trabajar." },
  { cat:"DATA",    title:"DATA para directivos",       lede:"Una guía para que los equipos directivos entiendan y aprovechen los datos en sus decisiones." },
  { cat:"IA",      title:"Cómo funciona… la IA",       lede:"Una explicación clara y sin tecnicismos de qué es y cómo funciona la inteligencia artificial." },
  { cat:"DIGITAL", title:"Visual Business",            lede:"Pensar y comunicar la estrategia de negocio con herramientas visuales." },
  { cat:"IA",      title:"Aprender en tiempos de IA",  lede:"Cómo seguir aprendiendo —y enseñar— cuando la inteligencia artificial lo cambia todo." },
  { cat:"DIGITAL", title:"Esto no es un móvil",        lede:"El dispositivo que llevas en el bolsillo es mucho más que un teléfono: una mirada a la cultura digital." },
];

// Each thematic family gets a colour from the TITONET system.
const TOPIC_TONE = {
  DATA:    "blue",
  IA:      "navy",
  DIGITAL: "amber",
};

function UpcomingCard({ book, idx }) {
  const tone = TOPIC_TONE[book.cat] || "navy";
  return (
    <article className={`bk-up-card tone-${tone}`}>
      <div className="bk-up-body">
        <span className="bk-up-cat">{book.cat}</span>
        <h3 className="bk-up-title">{book.title}</h3>
        <p className="bk-up-lede">{book.lede}</p>
        <div className="bk-up-foot">
          <span className="bk-up-pill">
            <span className="bk-up-pill-dot"/>Próximamente
          </span>
        </div>
      </div>
    </article>
  );
}

function UpcomingBooks() {
  return (
    <section id="proximos" className="bk-upcoming-wrap">
      <div className="container">
        <div className="bk-upcoming-head">
          <div className="bk-upcoming-head-left">
            <span className="eyebrow ac-eyebrow">Próximos libros</span>
            <h2 className="bk-upcoming-title">
              Lo que está&nbsp;<em>tomando forma</em>
            </h2>
            <p className="bk-upcoming-lede">
              Cada libro empieza como una pregunta y madura durante meses en un
              cuaderno. Estas son las próximas ideas, en distintas fases entre
              la observación y la edición — agrupadas por tema:
              {" "}<span className="bk-topic-chip data">Data</span>
              {" "}<span className="bk-topic-chip ia">IA</span>
              {" "}<span className="bk-topic-chip digital">Digital</span>.
            </p>
          </div>
          <ul className="bk-upcoming-meta">
            <li><strong>{UPCOMING.length}</strong><span>títulos en preparación</span></li>
            <li><strong>2026–28</strong><span>arco editorial previsto</span></li>
            <li><strong>3</strong><span>ejes temáticos</span></li>
          </ul>
        </div>

        <div className="bk-upcoming-grid">
          {UPCOMING.map((u, i) => <UpcomingCard key={u.title} book={u} idx={i}/>)}
        </div>

        <div className="bk-upcoming-foot">
          <a href="#sub" className="arrow-link">
            Avísame cuando se publiquen {I.arrow}
          </a>
        </div>
      </div>
    </section>
  );
}

// --- Substack callout ---
function SubstackCallout() {
  return (
    <section className="bk-substack-wrap">
      <div className="container">
        <a href="#" className="bk-substack">
          <span className="bk-substack-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 4h16v3H4zM4 9h16v3H4zM4 14h16l-8 6-8-6z" fill="#FFC72C"/>
            </svg>
          </span>
          <div className="bk-substack-text">
            <h3>Análisis, ideas y contenido exclusivo</h3>
            <p>
              Profundiza en los temas de mis libros y accede a contenido exclusivo
              para suscriptores en mi canal de Substack.
            </p>
          </div>
          <span className="bk-substack-cta">
            Ir a Substack {I.arrow}
          </span>
        </a>
      </div>
    </section>
  );
}

// ===== App =====
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#FFC72C"
}/*EDITMODE-END*/;

const PALETTES = {
  arena:   { bg:"#F2EDE6", bgSoft:"#EAE3D6", paper:"#FAFAF8", rule:"#DCD5C5", rule2:"#E5E7EB" },
  blanco:  { bg:"#FAFAF8", bgSoft:"#F2EDE6", paper:"#FFFFFF", rule:"#E5E7EB", rule2:"#D6E4F2" },
  azul:    { bg:"#D6E4F2", bgSoft:"#C8DAEC", paper:"#FAFAF8", rule:"#B7CCE4", rule2:"#D6E4F2" },
  gris:    { bg:"#E5E7EB", bgSoft:"#DADCE2", paper:"#FAFAF8", rule:"#C7CAD1", rule2:"#D6E4F2" },
};

function App() {
  const t = useTweaks(TWEAK_DEFAULTS);
  useScrolledHeader();

  React.useEffect(() => {
    const root = document.documentElement;
    const p = PALETTES[t.palette] || PALETTES.arena;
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
      <BooksBreadcrumbs/>
      <main id="main">
        <BooksHero/>
        <BooksListing/>
        <UpcomingBooks/>
        <SubstackCallout/>
      </main>
      <Newsletter/>
      <Footer/>
      <CookieBanner/>

      <TweaksPanel title="Tweaks" defaultPosition={{right:24, bottom:24}}>
        <TweakSection title="Paleta">
          <TweakRadio
            value={t.palette}
            onChange={v => t.setTweak("palette", v)}
            options={[
              {value:"arena",  label:"Arena"},
              {value:"blanco", label:"Blanco"},
              {value:"azul",   label:"Azul"},
              {value:"gris",   label:"Gris"},
            ]}
          />
        </TweakSection>
        <TweakSection title="Acento">
          <TweakColor
            value={t.accent}
            onChange={v => t.setTweak("accent", v)}
            options={["#FFC72C","#2F5FA7","#0B1D3A","#E5B016"]}
          />
        </TweakSection>
        <TweakSection title="Tipografía editorial">
          <TweakSelect
            value={t.headlineFont}
            onChange={v => t.setTweak("headlineFont", v)}
            options={["Merriweather","Source Serif 4","Lora"]}
          />
        </TweakSection>
        <TweakSection title="Tipografía UI">
          <TweakSelect
            value={t.uiFont}
            onChange={v => t.setTweak("uiFont", v)}
            options={["Inter","Manrope","DM Sans","Work Sans","IBM Plex Sans"]}
          />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
