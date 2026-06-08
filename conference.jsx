// ===== Conference detail page — ficha de conferencia =====
// Reutiliza Header, Footer, Newsletter, CookieBanner, useScrolledHeader.

// --- Icons locales ---
const CF_I = {
  arrowR: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>
  ),
  arrowUR: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8"/>
    </svg>
  ),
  play: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7L8 5z"/>
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3.5 2.5"/>
    </svg>
  ),
  mic: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="12" rx="3"/>
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/>
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18"/>
    </svg>
  ),
  audience: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="8" r="2.4"/>
      <circle cx="17" cy="8" r="2.4"/>
      <circle cx="12" cy="7" r="2.6"/>
      <path d="M2.5 18.5c.5-2.4 2.3-3.8 4.5-3.8s4 1.4 4.5 3.8"/>
      <path d="M12.5 18.5c.5-2.4 2.3-3.8 4.5-3.8s4 1.4 4.5 3.8"/>
    </svg>
  ),
  bookmark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4h12v17l-6-4-6 4V4z"/>
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>
    </svg>
  ),
};

// --- Breadcrumbs ---
function CfBreadcrumbs({ title }) {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <a href="Academic.html#conferencias">Conferencias</a>
      <span className="sep">›</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}

// --- Hero (masthead + visual) ---
function CfHero() {
  return (
    <section className="cf-hero">
      <div className="container cf-hero-grid">
        <div className="cf-hero-text">
          <div className="cf-eyebrow-row">
            <span className="eyebrow cf-eyebrow">Conferencia · 02</span>
            <span className="cf-eyebrow-rule" aria-hidden="true"/>
            <span className="cf-eyebrow-meta">Keynote · Data culture</span>
          </div>
          <h1 className="cf-title">
            ¿Para qué quieres datos<br/>
            <span className="accent">si después no les haces caso?</span>
          </h1>
          <p className="cf-lede">
            Una sesión necesaria sobre por qué, teniendo más datos
            que nunca, seguimos decidiendo igual que siempre. Sesgos, creencias
            y herramientas para mirar la información con criterio.
          </p>

          <ul className="cf-facts" aria-label="Detalles de la conferencia">
            <li>
              <span className="cf-fact-ic">{CF_I.clock}</span>
              <span className="cf-fact-l">Duración</span>
              <span className="cf-fact-v">45 – 60 min</span>
            </li>
            <li>
              <span className="cf-fact-ic">{CF_I.mic}</span>
              <span className="cf-fact-l">Formato</span>
              <span className="cf-fact-v">Keynote + Q&amp;A</span>
            </li>
            <li>
              <span className="cf-fact-ic">{CF_I.globe}</span>
              <span className="cf-fact-l">Idiomas</span>
              <span className="cf-fact-v">ES · CAT · EN</span>
            </li>
            <li>
              <span className="cf-fact-ic">{CF_I.audience}</span>
              <span className="cf-fact-l">Audiencia</span>
              <span className="cf-fact-v">Directivos · Equipos</span>
            </li>
          </ul>

          <div className="cf-cta-row">
            <a href="#solicitar" className="btn-primary cf-cta-primary">
              Solicitar conferencia {CF_I.arrowR}
            </a>
            <a href="#muestra" className="cf-cta-secondary">
              <span className="cf-cta-play">{CF_I.play}</span>
              <span>Ver vídeo muestra</span>
            </a>
          </div>
        </div>

        <CfHeroVisual/>
      </div>
    </section>
  );
}

function CfHeroVisual() {
  return (
    <figure className="cf-hero-visual">
      <div className="cf-hero-stage">
        <img
          src="brand/conference-keynote.jpg"
          alt="Fernando de la Rosa impartiendo la conferencia «¿Para qué quieres datos si después no les haces caso?» en directo."
          className="cf-stage-img"
          loading="eager"
        />
        <span className="cf-stage-badge" aria-hidden="true">En directo · Keynote 02</span>
      </div>

      <figcaption className="cf-hero-foot">
        <span className="cf-hero-foot-tag">Escenario · Keynote</span>
        <span className="cf-hero-foot-cap">eventos · comités de dirección · formaciones internas</span>
      </figcaption>
    </figure>
  );
}

// --- Block: Contexto + Objetivo ---
function CfIntro() {
  return (
    <section className="cf-intro container">
      <div className="cf-intro-grid">
        <article className="cf-block">
          <div className="cf-block-head">
            <span className="cf-block-num">01</span>
            <span className="cf-block-eyebrow">Contexto</span>
          </div>
          <p className="cf-block-body">
            Vivimos rodeados de datos como nunca antes en la historia, pero
            seguimos tomando decisiones por intuición, creencias y sesgos.
            Nadie nos ha enseñado a leer datos ni en el colegio ni en la
            universidad, y sin embargo los datos están presentes en cada
            decisión de nuestra vida cotidiana y profesional.
          </p>
        </article>

        <article className="cf-block">
          <div className="cf-block-head">
            <span className="cf-block-num">02</span>
            <span className="cf-block-eyebrow">Objetivo</span>
          </div>
          <p className="cf-block-body">
            Provocar una reflexión sobre la relación que tenemos con los datos
            —por qué los ignoramos, cómo nos engañamos con ellos— y ofrecer
            herramientas prácticas para desarrollar una mirada más crítica y
            precisa sobre la información que recibimos.
          </p>
        </article>
      </div>
    </section>
  );
}

// --- Block: Mensajes clave ---
const KEY_MESSAGES = [
  {
    n: "01",
    title: "Los datos nos dicen una cosa y nosotros pasamos olímpicamente.",
    body: (
      <>
        Preferimos nuestra experiencia sesgada a una tecnología conectada en
        tiempo real. El <strong>GPS vs. el camino de siempre</strong> es la
        metáfora perfecta.
      </>
    ),
    tag: "Intuición vs. evidencia",
  },
  {
    n: "02",
    title: "El sesgo de confirmación es el enemigo silencioso.",
    body: (
      <>
        Nuestra cabeza construye filtros —creencias— que validan lo que ya
        pensamos y rechazan lo que no encaja. <em>El relato se come al dato
        con patatas.</em>
      </>
    ),
    tag: "Sesgos cognitivos",
  },
  {
    n: "03",
    title: "Todos llevamos un terraplanista por dentro.",
    body: (
      <>
        Hay algo en lo que creemos con firmeza y no estamos dispuestos a
        renunciar a pesar de lo que digan los datos. Identificarlo es el
        primer paso.
      </>
    ),
    tag: "Creencias bloqueantes",
  },
  {
    n: "04",
    title: "No todos los datos son iguales: el Data Score.",
    body: (
      <>
        Como el Nutri-Score alimentario, necesitamos aprender a graduar la
        fiabilidad de un dato: <strong>A</strong> (confía), <strong>B</strong>
        {" "}(orientativo), <strong>C</strong> (pregúntale a tu cuñado),{" "}
        <strong>D</strong> (ni lo mires).
      </>
    ),
    tag: "Marco práctico",
  },
  {
    n: "05",
    title: "La vida con datos se vive mejor.",
    body: (
      <>
        Usar los datos para detectar las creencias que nos limitan y observar
        el mundo con mayor precisión no es cosa de analistas. Es una habilidad
        cotidiana y profesional.
      </>
    ),
    tag: "Hábito cotidiano",
  },
];

function KeyMessageCard({ n, title, body, tag, featured }) {
  return (
    <article className={`cf-msg ${featured ? "is-featured" : ""}`}>
      <div className="cf-msg-rail">
        <span className="cf-msg-num">{n}</span>
        <span className="cf-msg-line" aria-hidden="true"/>
      </div>
      <div className="cf-msg-body">
        <span className="cf-msg-tag">{tag}</span>
        <h3 className="cf-msg-title">{title}</h3>
        <p className="cf-msg-text">{body}</p>
      </div>
    </article>
  );
}

function CfMessages() {
  return (
    <section className="cf-section cf-messages" aria-labelledby="cf-msg-title">
      <div className="container">
        <header className="cf-section-head">
          <span className="cf-section-eyebrow">Mensajes clave</span>
          <h2 id="cf-msg-title" className="cf-section-title">
            Cinco ideas que el público se lleva a casa.
          </h2>
          <p className="cf-section-lede">
            La conferencia se construye alrededor de cinco mensajes simples y
            recordables. Ninguno necesita conocimientos previos; todos
            cambian la forma de mirar los datos al día siguiente.
          </p>
        </header>

        <div className="cf-msg-grid">
          {KEY_MESSAGES.map((m, i) => (
            <KeyMessageCard
              key={m.n}
              n={m.n}
              title={m.title}
              body={m.body}
              tag={m.tag}
              featured={i === 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Block: Vídeo muestra ---
function CfSample() {
  return (
    <section id="muestra" className="cf-section cf-sample" aria-labelledby="cf-sample-title">
      <div className="container">
        <header className="cf-section-head">
          <span className="cf-section-eyebrow">Vídeo muestra</span>
          <h2 id="cf-sample-title" className="cf-section-title">
            Cómo suena esta conferencia en directo.
          </h2>
          <p className="cf-section-lede">
            Un fragmento de la sesión grabado en evento. Da una idea del tono,
            el ritmo y la forma de plantear las ideas.
          </p>
        </header>

        <div className="cf-video-wrap">
          <div className="cf-video">
            <div className="cf-video-embed">
              <iframe
                src="https://www.youtube.com/embed/NRLvPo6iHCE?si=I9-Bkr86R3-Pmoox"
                title="¿Para qué quieres datos si después no les haces caso? — Keynote"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="cf-video-foot">
              <div>
                <span className="cf-video-eyebrow">Fragmento · grabado en evento</span>
                <span className="cf-video-title">¿Para qué quieres datos si después no les haces caso? — Keynote</span>
              </div>
              <a
                href="https://www.youtube.com/watch?v=NRLvPo6iHCE"
                target="_blank"
                rel="noopener noreferrer"
                className="cf-video-link"
              >
                Ver en YouTube {CF_I.arrowUR}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Block: Solicitar ---
function CfRequest() {
  return (
    <section id="solicitar" className="cf-request" aria-labelledby="cf-req-title">
      <div className="container cf-request-grid">
        <div className="cf-request-text">
          <span className="cf-request-eyebrow">¿Te encaja para tu evento?</span>
          <h2 id="cf-req-title" className="cf-request-title">
            Cuéntame el contexto y te respondo si me cuadra.
          </h2>
          <p className="cf-request-lede">
            Suelo hacer esta conferencia para comités de dirección, eventos
            sectoriales, kick-offs internos y programas executive. Si me
            cuentas un poco el formato, te digo en 48&nbsp;h si encajamos
            y cómo lo adapto.
          </p>
          <ul className="cf-request-list">
            <li><span className="cf-request-bullet" aria-hidden="true"/>Adapto el guion al sector y al nivel de la audiencia.</li>
            <li><span className="cf-request-bullet" aria-hidden="true"/>Disponible online u on-site, en ES · CAT · EN.</li>
            <li><span className="cf-request-bullet" aria-hidden="true"/>Puedo combinarla con un taller corto para directivos.</li>
          </ul>
        </div>
        <aside className="cf-request-card">
          <span className="cf-request-card-eyebrow">Reserva</span>
          <h3 className="cf-request-card-title">Cuéntame el evento.</h3>
          <a href="mailto:hola@titonet.com" className="btn-primary cf-request-cta">
            Solicitar conferencia {CF_I.arrowR}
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
            <span className="cf-request-ic">{CF_I.download}</span>
            <span>Descargar dossier (PDF)</span>
          </a>
        </aside>
      </div>
    </section>
  );
}

// --- Block: Otras conferencias ---
const RELATED = [
  { n:"01", title:"Adaptación profesional a la IA", lede:"Cómo la inteligencia artificial está redefiniendo el trabajo y qué implica adaptarse de verdad." },
  { n:"03", title:"Digital Culture", lede:"La transformación digital que hemos vivido y cómo la tecnología es el mejor reflejo de nuestro tiempo." },
  { n:"04", title:"¿Qué has aprendido este año?", lede:"En un contexto de cambio acelerado, aprender es parte de tu trabajo: reflexión sobre el conocimiento que incorporamos." },
];

function CfRelated() {
  return (
    <section className="cf-section cf-related" aria-labelledby="cf-rel-title">
      <div className="container">
        <header className="cf-section-head">
          <span className="cf-section-eyebrow">Otras conferencias</span>
          <h2 id="cf-rel-title" className="cf-section-title">Tres temas más sobre los que también hablo.</h2>
        </header>
        <div className="cf-related-grid">
          {RELATED.map((r) => (
            <a key={r.n} href="#" className="cf-related-card">
              <span className="cf-related-n">{r.n}</span>
              <h3 className="cf-related-title">{r.title}</h3>
              <p className="cf-related-lede">{r.lede}</p>
              <span className="cf-related-cta">
                <span>Ver conferencia</span>
                <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== App =====
const CF_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#FFC72C",
  "featuredMsg": 4
}/*EDITMODE-END*/;

const CF_PALETTES = {
  arena:   { bg:"#F2EDE6", bgSoft:"#EAE3D6", paper:"#FAFAF8", rule:"#DCD5C5", rule2:"#E5E7EB" },
  blanco:  { bg:"#FAFAF8", bgSoft:"#F2EDE6", paper:"#FFFFFF", rule:"#E5E7EB", rule2:"#D6E4F2" },
  azul:    { bg:"#D6E4F2", bgSoft:"#C8DAEC", paper:"#FAFAF8", rule:"#B7CCE4", rule2:"#D6E4F2" },
  gris:    { bg:"#E5E7EB", bgSoft:"#DADCE2", paper:"#FAFAF8", rule:"#C7CAD1", rule2:"#D6E4F2" },
};

function App() {
  const t = useTweaks(CF_TWEAK_DEFAULTS);
  useScrolledHeader();

  React.useEffect(() => {
    const root = document.documentElement;
    const p = CF_PALETTES[t.palette] || CF_PALETTES.arena;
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
      <CfBreadcrumbs title="¿Para qué quieres datos si después no les haces caso?"/>

      <main id="main" className="cf-page">
        <CfHero/>
        <CfIntro/>
        <CfMessages/>
        <CfSample/>
        <CfRequest/>
        <CfRelated/>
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
