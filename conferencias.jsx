// ===== Conferencias — índice / landing =====
// Reúne las cuatro conferencias, cuándo encaja una charla y las empresas
// con las que ha trabajado. Reutiliza Header, Footer, Newsletter,
// CookieBanner, useScrolledHeader y window.I. Comparte estilos con
// conference.css (.cf-section, .cf-request…).

// --- Breadcrumbs ---
function CxBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <span aria-current="page">Conferencias</span>
    </nav>
  );
}

// --- Hero ---
function CxHero() {
  return (
    <section className="cx-hero">
      <div className="container cx-hero-grid">
        <div className="cx-hero-text">
          <div className="cx-eyebrow-row">
            <span className="eyebrow cx-eyebrow">Conferencias</span>
            <span className="cx-eyebrow-rule" aria-hidden="true"/>
            <span className="cx-eyebrow-meta">Keynotes · eventos · comités</span>
          </div>
          <h1 className="cx-title">
            Ideas que ponen<br/>
            a pensar <span className="accent">a toda la sala.</span>
          </h1>
          <p className="cx-lede">
            Llevo a escenarios, comités y convenciones cuatro temas sobre IA,
            datos, cultura digital y aprendizaje. Charlas directas, sin relleno,
            pensadas para que el público salga mirando su trabajo de otra manera.
          </p>
          <div className="cx-cta-row">
            <a href="#solicitar" className="btn-primary cx-cta-primary">
              Solicitar conferencia {I.arrow}
            </a>
            <a href="Conference.html#muestra" className="cx-cta-secondary">
              {I.play} Ver vídeo muestra
            </a>
          </div>
        </div>

        <figure className="cx-hero-photo has-img">
          <img
            className="cx-hero-img"
            src="brand/conferencias-hero-tedx.jpg"
            alt="Fernando de la Rosa en el escenario de TEDx Tarragona."
            loading="eager"
            decoding="async"
          />
          <div className="frame-corners">
            <span className="tl"/><span className="tr"/><span className="bl"/><span className="br"/>
          </div>
          <figcaption className="cx-hero-cap">
            <span className="cx-hero-cap-type">En directo</span>
            <span className="cx-hero-cap-place">TEDx · Tarragona</span>
          </figcaption>
        </figure>
      </div>

      <div className="container">
        <div className="cx-statbar" aria-label="Datos rápidos">
          <div className="cx-stat">
            <span className="cx-stat-fig">04</span>
            <span className="cx-stat-txt">
              <span className="cx-stat-l">Conferencias</span>
              <span className="cx-stat-d">Cuatro temas listos para tu evento.</span>
            </span>
          </div>
          <div className="cx-stat">
            <span className="cx-stat-fig">03</span>
            <span className="cx-stat-txt">
              <span className="cx-stat-l">Idiomas</span>
              <span className="cx-stat-d">Español · Catalán · Inglés.</span>
            </span>
          </div>
          <div className="cx-stat">
            <span className="cx-stat-fig">45<span className="u">–90'</span></span>
            <span className="cx-stat-txt">
              <span className="cx-stat-l">Duración</span>
              <span className="cx-stat-d">De keynote breve a sesión completa.</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Las conferencias (4) — cajas estilo Académico (.ac-talk) ---
const TALKS = [
  {
    n: "01",
    title: "Adaptación profesional a la IA",
    lede: "Cómo la inteligencia artificial está redefiniendo el trabajo y qué implica adaptarse de verdad —no en titulares, sino en el día a día.",
    href: "Conference.html",
  },
  {
    n: "02",
    title: <>¿Para qué quieres datos si después no les haces caso?</>,
    lede: "Una sesión incómoda sobre por qué, teniendo más datos que nunca, seguimos decidiendo por sesgos, creencias y cultura de grupo.",
    href: "Conference.html",
  },
  {
    n: "03",
    title: "Digital Culture",
    lede: "La transformación digital que hemos vivido y cómo la tecnología es el mejor reflejo de nuestro tiempo y de quiénes somos.",
    href: "Conference.html",
  },
  {
    n: "04",
    title: "¿Qué has aprendido este año?",
    lede: "En un contexto de cambio acelerado, aprender es parte del trabajo. Una reflexión sobre qué conocimiento incorporamos —y cuál no.",
    href: "Conference.html",
  },
];

function TalkCard({ n, title, lede, href }) {
  return (
    <article className="ac-talk">
      <span className="ac-talk-n">{n}</span>
      <h3 className="ac-talk-title">{title}</h3>
      <p className="ac-talk-lede">{lede}</p>
      <div className="ac-talk-foot">
        <a href={href} className="article-link ac-talk-link" aria-label="Ver conferencia">
          <span>Ver conferencia</span>
          <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
        </a>
      </div>
    </article>
  );
}

function CxTalks() {
  return (
    <section className="cf-section cx-talks container" id="conferencias">
      <header className="cf-section-head">
        <span className="cf-section-eyebrow">Las conferencias</span>
        <h2 className="cf-section-title">Cuatro temas sobre los que hablo.</h2>
        <p className="cf-section-lede">
          Cada una funciona como keynote independiente y se adapta al sector y
          al nivel de la audiencia. Se pueden combinar con un taller corto para
          directivos.
        </p>
      </header>
      <div className="ac-talks-grid four">
        {TALKS.map(t => <TalkCard key={t.n} {...t}/>)}
      </div>
    </section>
  );
}

// --- Cuándo me puedes llamar ---
const WHEN = [
  { n:"01", ic:"chess",   title:"Comités de dirección",
    desc:"Sesiones para alinear criterio y decisiones en la mesa donde se decide." },
  { n:"02", ic:"culture", title:"Reuniones de equipo",
    desc:"Una charla que sacude rutinas y pone al equipo a pensar distinto." },
  { n:"03", ic:"mic",     title:"Convenciones de empresa",
    desc:"Keynote de apertura o cierre para grandes audiencias internas." },
  { n:"04", ic:"globe",   title:"Outdoors y jornadas",
    desc:"Formato inspiracional para encuentros fuera de la oficina." },
  { n:"05", ic:"target",  title:"Proyectos estratégicos",
    desc:"Narrativa y marco para presentar y defender proyectos clave." },
];

function CxWhen() {
  return (
    <section className="cx-when container">
      <div className="cx-when-head">
        <span className="cf-section-eyebrow">Cuándo me puedes llamar</span>
        <p className="cx-when-lede">Situaciones donde una charla encaja —para mover una conversación o abrir un evento.</p>
      </div>
      <div className="cx-when-row">
        {WHEN.map(w => (
          <article className="cx-when-item" key={w.n}>
            <span className="cx-when-ic">{I[w.ic]}</span>
            <h3 className="cx-when-title">{w.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

// --- Empresas / logos ---
const COMPANIES = [
  "Orange", "SEAT", "Leroy Merlin",
  "Henkel", "Pernod Ricard", "Bacardi",
  "Mapfre", "AXA", "BBVA",
];

function CxLogos() {
  return (
    <section className="cf-section cx-logos container">
      <header className="cf-section-head">
        <span className="cf-section-eyebrow">Empresas</span>
        <h2 className="cf-section-title">Dónde he subido al escenario.</h2>
        <p className="cf-section-lede">
          Algunas de las compañías en cuyos comités, convenciones y eventos
          internos he dado conferencias.
        </p>
      </header>
      <div className="cx-logobar">
        {COMPANIES.map((c, i) => (
          <React.Fragment key={c}>
            {i > 0 ? <span className="cx-logobar-sep" aria-hidden="true"/> : null}
            <span className="cx-logobar-item">{c}</span>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

// --- Solicitar (bloque oscuro, comparte estilos cf-request) ---
function CxRequest() {
  return (
    <section id="solicitar" className="cf-request" aria-labelledby="cx-req-title">
      <div className="container cf-request-grid">
        <div className="cf-request-text">
          <span className="cf-request-eyebrow">¿Te encaja para tu evento?</span>
          <h2 id="cx-req-title" className="cf-request-title">
            Cuéntame el contexto y te respondo si me cuadra.
          </h2>
          <p className="cf-request-lede">
            Comités de dirección, convenciones, kick-offs, jornadas outdoor o
            programas executive. Si me cuentas el formato y la audiencia, te digo
            en 48&nbsp;h si encajamos y qué tema adapto mejor.
          </p>
          <ul className="cf-request-list">
            <li><span className="cf-request-bullet" aria-hidden="true"/>Adapto el guion al sector y al nivel de la audiencia.</li>
            <li><span className="cf-request-bullet" aria-hidden="true"/>Disponible online u on-site, en ES · CAT · EN.</li>
            <li><span className="cf-request-bullet" aria-hidden="true"/>Combinable con un taller corto para directivos.</li>
          </ul>
        </div>
        <aside className="cf-request-card">
          <span className="cf-request-card-eyebrow">Reserva</span>
          <h3 className="cf-request-card-title">Cuéntame el evento.</h3>
          <a href="mailto:hola@titonet.com" className="btn-primary cf-request-cta">
            Solicitar conferencia {I.arrow}
          </a>
          <div className="cf-request-meta">
            <span className="cf-request-meta-row">
              <span className="cf-request-meta-l">Email</span>
              <span className="cf-request-meta-v">hola@titonet.com</span>
            </span>
            <span className="cf-request-meta-row">
              <span className="cf-request-meta-l">Respuesta</span>
              <span className="cf-request-meta-v">~ 48&nbsp;h laborables</span>
            </span>
            <span className="cf-request-meta-row">
              <span className="cf-request-meta-l">Idiomas</span>
              <span className="cf-request-meta-v">ES · CAT · EN</span>
            </span>
          </div>
          <a href="#" className="cf-request-secondary">
            <span className="cf-request-ic">{I.report}</span>
            <span>Descargar dossier (PDF)</span>
          </a>
        </aside>
      </div>
    </section>
  );
}

// ===== App =====
const CX_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#FFC72C"
}/*EDITMODE-END*/;

const CX_PALETTES = {
  arena:   { bg:"#F2EDE6", bgSoft:"#EAE3D6", paper:"#FAFAF8", rule:"#DCD5C5", rule2:"#E5E7EB" },
  blanco:  { bg:"#FAFAF8", bgSoft:"#F2EDE6", paper:"#FFFFFF", rule:"#E5E7EB", rule2:"#D6E4F2" },
  azul:    { bg:"#D6E4F2", bgSoft:"#C8DAEC", paper:"#FAFAF8", rule:"#B7CCE4", rule2:"#D6E4F2" },
  gris:    { bg:"#E5E7EB", bgSoft:"#DADCE2", paper:"#FAFAF8", rule:"#C7CAD1", rule2:"#D6E4F2" },
};

function App() {
  const t = useTweaks(CX_TWEAK_DEFAULTS);
  useScrolledHeader();

  React.useEffect(() => {
    const root = document.documentElement;
    const p = CX_PALETTES[t.palette] || CX_PALETTES.arena;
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
      <CxBreadcrumbs/>

      <main id="main" className="cx-page">
        <CxHero/>
        <CxTalks/>
        <CxWhen/>
        <CxLogos/>
        <CxRequest/>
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
            options={["#FFC72C","#E5B016","#2F5FA7","#0B1D3A"]}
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
