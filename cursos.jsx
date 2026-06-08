// ===== Cursos page — content & sections =====
// Reuses Header, Footer, Newsletter, CookieBanner from components.jsx.

// --- Local icons used only in this page (line-art, navy by default) ---
const CU_I = {
  brain: I.brain,
  puzzle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 3h3.5a.5.5 0 0 1 .5.5V7c0 .55.45 1 1 1s1-.45 1-1a2 2 0 1 1 2 2c-.55 0-1 .45-1 1s.45 1 1 1h2.5a.5.5 0 0 1 .5.5V14"/>
      <path d="M11 3v3.5c0 .55-.45 1-1 1s-1-.45-1-1a2 2 0 1 0-2 2c.55 0 1 .45 1 1s-.45 1-1 1H3.5a.5.5 0 0 0-.5.5V14"/>
      <path d="M14 21h-3.5a.5.5 0 0 1-.5-.5V17c0-.55-.45-1-1-1s-1 .45-1 1a2 2 0 1 1-2-2c.55 0 1-.45 1-1s-.45-1-1-1H3.5a.5.5 0 0 1-.5-.5"/>
      <path d="M14 21v-3.5c0-.55.45-1 1-1s1 .45 1 1a2 2 0 1 0 2-2c-.55 0-1-.45-1-1s.45-1 1-1h2.5a.5.5 0 0 0 .5-.5"/>
    </svg>
  ),
  target: I.target,
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4s5-.5 6 1c.5 1.5 1 6 1 6s-3.5-.5-6-3-1-4-1-4z" transform="rotate(-10 14 4)"/>
      <path d="M5.5 13.5L9 17l-1.5 3-3-.5L4 16.5l1.5-3z"/>
      <path d="M9 13l-2 2"/>
      <path d="M14 14a8 8 0 0 0-4-4l4-4c4 1 7 4 8 8l-4 4-4-4z"/>
      <circle cx="15.5" cy="8.5" r="1.2"/>
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M8 12.5l2.5 2.5L16 9.5"/>
    </svg>
  ),
  checkSmall: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5 9-11"/>
    </svg>
  ),
  laptop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="11" rx="1.5"/>
      <path d="M2 19h20"/>
      <path d="M10 16h4"/>
    </svg>
  ),
  cap: I.cap,
  people: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8.5" r="2.6"/>
      <circle cx="16" cy="8.5" r="2.6"/>
      <path d="M3 19c0-2.6 2.2-4.7 5-4.7s5 2.1 5 4.7"/>
      <path d="M11 19c0-2.6 2.2-4.7 5-4.7s5 2.1 5 4.7"/>
    </svg>
  ),
  globe: I.globe,
  bookOpen: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 5.5C5.5 4 9 4 12 5.5 15 4 18.5 4 21 5.5V19c-2.5-1.5-6-1.5-9 0-3-1.5-6.5-1.5-9 0V5.5z"/>
      <path d="M12 5.5V19"/>
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h16v11H10l-4 4v-4H4z"/>
      <path d="M8 10h8M8 13h5"/>
    </svg>
  ),
};

// --- Breadcrumbs ---
function CuBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <span aria-current="page">Cursos</span>
    </nav>
  );
}

// --- Hero ---
function CursosHero() {
  return (
    <section className="cu-hero">
      <div className="container cu-hero-grid">
        <div className="cu-hero-text">
          <span className="eyebrow cu-eyebrow">Cursos online</span>
          <h1 className="cu-title">
            Aprende IA, datos y estrategia digital para <span className="accent">transformar tu forma de trabajar.</span>
          </h1>
          <p className="cu-lede">
            Cursos prácticos para comprender la inteligencia artificial,
            trabajar mejor con datos, diseñar estrategias digitales
            y desarrollar un método de aprendizaje continuo.
          </p>
          <a href="#mapa" className="cu-hero-cta">
            Ver mapa de contenidos {CU_I.arrowRight}
          </a>
        </div>
        <CursosHeroPhoto/>
      </div>
    </section>
  );
}

function CursosHeroPhoto() {
  return (
    <div className="cu-hero-photo">
      <svg className="placeholder-pattern" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cu-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F2EDE6"/>
            <stop offset="1" stopColor="#E5DCC8"/>
          </linearGradient>
        </defs>
        <rect width="500" height="400" fill="url(#cu-bg)"/>

        {/* Diagram board (paper) — back */}
        <g transform="translate(260, 30)">
          <rect x="0" y="0" width="170" height="200" fill="#FAFAF8" stroke="#D9D2C2" strokeWidth="1.2"/>
          {/* node: IA center */}
          <circle cx="85" cy="100" r="22" fill="none" stroke="#0B1D3A" strokeWidth="1.1"/>
          <text x="85" y="104" textAnchor="middle" fontFamily="Merriweather" fontSize="13" fill="#0B1D3A">IA</text>
          {/* satellite nodes */}
          <circle cx="35" cy="58" r="13" fill="none" stroke="#0B1D3A" strokeWidth="1"/>
          <path d="M30 56 q5 -4 10 0 q-2 4 -5 4 q-3 0 -5 -4z" fill="#0B1D3A"/>
          <line x1="48" y1="68" x2="68" y2="88" stroke="#0B1D3A" strokeWidth=".8"/>

          <circle cx="38" cy="148" r="13" fill="none" stroke="#0B1D3A" strokeWidth="1"/>
          <g transform="translate(31,142)" fill="#0B1D3A">
            <rect x="0" y="6" width="2.2" height="6"/>
            <rect x="4" y="3" width="2.2" height="9"/>
            <rect x="8" y="0" width="2.2" height="12"/>
          </g>
          <line x1="51" y1="142" x2="68" y2="115" stroke="#0B1D3A" strokeWidth=".8"/>

          <circle cx="135" cy="130" r="13" fill="none" stroke="#0B1D3A" strokeWidth="1"/>
          <path d="M130 124 v12 M130 124 h10 M130 130 h8 M130 136 h10" stroke="#0B1D3A" strokeWidth="1" fill="none"/>
          <line x1="122" y1="125" x2="105" y2="110" stroke="#0B1D3A" strokeWidth=".8"/>
        </g>

        {/* Plant + vase on right */}
        <g transform="translate(380, 130)">
          <g stroke="#3A5A3A" strokeWidth="1" fill="none" strokeLinecap="round">
            <path d="M30 100 q-15 -40 -20 -80"/>
            <path d="M30 100 q-5 -40 5 -90"/>
            <path d="M30 100 q15 -30 30 -65"/>
            <path d="M30 100 q25 -20 50 -40"/>
          </g>
          {[
            [10,30],[12,55],[18,75],
            [38,10],[36,40],[42,65],
            [55,40],[68,60],
            [70,55],[82,68]
          ].map(([cx,cy],i)=>(
            <ellipse key={i} cx={cx} cy={cy} rx="6" ry="9" fill="#4F7050" transform={`rotate(${(i*37)%180-90} ${cx} ${cy})`}/>
          ))}
          {/* vase */}
          <path d="M10 100 Q5 130 15 165 L55 165 Q65 130 60 100 Z" fill="#EFE7D7" stroke="#C8BFAC" strokeWidth="1"/>
          <ellipse cx="35" cy="100" rx="25" ry="4" fill="#D9CFB8"/>
        </g>

        {/* Stack of books — foreground */}
        <g transform="translate(60, 250)">
          {/* book 4 (bottom) */}
          <rect x="0"  y="105" width="300" height="32" fill="#1F2535" stroke="#0B1D3A" strokeWidth="0.6"/>
          <rect x="0"  y="105" width="6"   height="32" fill="#0B1D3A"/>
          <rect x="20" y="115" width="120" height="12" fill="#F2EDE6"/>
          <text x="28" y="124" fontFamily="Merriweather" fontSize="10" fill="#0B1D3A">Learning to Learn</text>
          <rect x="270" y="118" width="20" height="6" fill="#FFC72C"/>

          {/* book 3 */}
          <rect x="10" y="75" width="296" height="32" fill="#26314A" stroke="#0B1D3A" strokeWidth="0.6"/>
          <rect x="10" y="75" width="6"   height="32" fill="#0B1D3A"/>
          <rect x="30" y="85" width="120" height="12" fill="#F2EDE6"/>
          <text x="38" y="94" fontFamily="Merriweather" fontSize="10" fill="#0B1D3A">Digital Strategy</text>
          <rect x="276" y="88" width="20" height="6" fill="#FFC72C"/>

          {/* book 2 */}
          <rect x="6"  y="45" width="298" height="32" fill="#1A2236" stroke="#0B1D3A" strokeWidth="0.6"/>
          <rect x="6"  y="45" width="6"   height="32" fill="#0B1D3A"/>
          <rect x="26" y="55" width="120" height="12" fill="#F2EDE6"/>
          <text x="34" y="64" fontFamily="Merriweather" fontSize="10" fill="#0B1D3A">Data Thinking</text>
          <rect x="272" y="58" width="20" height="6" fill="#FFC72C"/>

          {/* book 1 (top) */}
          <rect x="14" y="15" width="290" height="32" fill="#101728" stroke="#0B1D3A" strokeWidth="0.6"/>
          <rect x="14" y="15" width="6"   height="32" fill="#0B1D3A"/>
          <rect x="34" y="25" width="130" height="12" fill="#F2EDE6"/>
          <text x="42" y="34" fontFamily="Merriweather" fontSize="10" fill="#0B1D3A">The AI Advantage</text>
          <rect x="280" y="28" width="20" height="6" fill="#FFC72C"/>
        </g>

        {/* Coffee mug */}
        <g transform="translate(360, 310)">
          <ellipse cx="30" cy="8" rx="28" ry="6" fill="#EDE3CE" stroke="#C8BFAC" strokeWidth="0.8"/>
          <path d="M2 8 Q4 65 30 68 Q56 65 58 8" fill="#F4ECDA" stroke="#C8BFAC" strokeWidth="0.8"/>
          <path d="M58 20 Q72 26 70 38 Q68 50 58 50" fill="none" stroke="#C8BFAC" strokeWidth="1.2"/>
          <ellipse cx="30" cy="10" rx="22" ry="3.5" fill="#7A6448" opacity="0.6"/>
        </g>

        {/* notebook + pen — bottom right */}
        <g transform="translate(290, 360)">
          <rect x="0" y="0" width="180" height="36" fill="#FAFAF8" stroke="#D9D2C2" strokeWidth="0.8"/>
          <line x1="0" y1="8"  x2="180" y2="8"  stroke="#E0D8C6" strokeWidth="0.5"/>
          <line x1="0" y1="16" x2="180" y2="16" stroke="#E0D8C6" strokeWidth="0.5"/>
          <line x1="0" y1="24" x2="180" y2="24" stroke="#E0D8C6" strokeWidth="0.5"/>
          {/* pen */}
          <g transform="translate(60, 20) rotate(-8)">
            <rect x="0" y="0" width="100" height="3.5" fill="#0B1D3A"/>
            <polygon points="100,0 108,1.75 100,3.5" fill="#FFC72C"/>
          </g>
        </g>
      </svg>
      <div className="frame-corners">
        <span className="tl"/><span className="tr"/><span className="bl"/><span className="br"/>
      </div>
      <span className="photo-cap">setup · estudio · escritorio</span>
    </div>
  );
}

// --- Section heading (centered with hairline) ---
function CuSectionHead({ eyebrow, title }) {
  return (
    <div className="cu-section-head">
      <span className="cu-section-eyebrow">{eyebrow}</span>
      <h2 className="cu-section-title">{title}</h2>
    </div>
  );
}

// --- Mapa de contenidos ---
function Step({ n, label, icon, desc, items, active }) {
  return (
    <div className={`cu-step ${active ? "is-active" : ""}`}>
      <div className="cu-step-head">
        <span className="cu-step-num">{n}</span>
        <span className="cu-step-ic">{icon}</span>
      </div>
      <h3 className="cu-step-label">{label}</h3>
      <p className="cu-step-desc">{desc}</p>
      <ul className="cu-step-list">
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  );
}

function StepArrow() {
  return (
    <div className="cu-step-sep" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M5 12h14M13 6l6 6-6 6"/>
      </svg>
    </div>
  );
}

function MapaContenidos() {
  return (
    <section id="mapa" className="cu-section">
      <div className="container">
        <CuSectionHead eyebrow="Mapa de contenidos" title="Aprende IA paso a paso"/>
        <div className="cu-steps">
          <Step
            n="1" label="Comprende" icon={CU_I.brain}
            desc="Entiende qué está pasando y cómo la IA cambia el trabajo profesional."
            items={[
              "Adaptación profesional a la IA",
              "Explorando ChatGPT",
              "Personalización de ChatGPT",
              "Configuración avanzada",
            ]}
          />
          <StepArrow/>
          <Step
            n="2" label="Integra" icon={CU_I.puzzle}
            desc="Lleva la IA a tu día a día, tus equipos y tus procesos de trabajo."
            items={[
              "Pasaporte IA",
              "Habilidades individuales con IA",
              "Habilidades de equipo con IA",
              "Liderazgo con IA",
            ]}
          />
          <StepArrow/>
          <Step
            n="3" label="Practica" icon={CU_I.target}
            desc="Aprende haciendo con retos, ejercicios, casos reales y revisión crítica."
            items={[
              "Reto 1: El prompt perfecto",
              "Reto 2: Personaliza la IA",
              "Reto 3: La IA alucina",
              "Mapa de tareas con IA",
            ]}
          />
          <StepArrow/>
          <Step
            n="4" label="Crea" icon={CU_I.rocket} active
            desc="Construye sistemas, agentes, presentaciones y entornos de trabajo apoyados en IA."
            items={[
              "Crea agentes",
              "Crea presentaciones",
              "Diseña asistentes",
              "Organiza tu sistema de conocimiento",
            ]}
          />
        </div>
        <div className="cu-cta-row">
          <a href="#" className="cu-cta-outline">
            Ver los cursos {CU_I.arrowRight}
          </a>
        </div>
      </div>
    </section>
  );
}

// --- Capacidades complementarias ---
function CapCard({ tone, icon, title, desc, items }) {
  return (
    <div className={`cu-cap ${tone}`}>
      <div className="cu-cap-head">
        <span className="cu-cap-ic">{icon}</span>
        <div>
          <h3 className="cu-cap-title">{title}</h3>
        </div>
      </div>
      <p className="cu-cap-desc">{desc}</p>
      <ul className="cu-cap-list">
        {items.map((it, i) => (
          <li key={i}>
            <span className="check">{CU_I.check}</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CapacidadesComplementarias() {
  return (
    <section className="cu-section">
      <div className="container">
        <CuSectionHead eyebrow="Capacidades complementarias" title="Tres áreas que sostienen tu aprendizaje"/>
        <div className="cu-caps">
          <CapCard
            tone="green" icon={I.bars} title="Datos"
            desc="Aprende a leer, interpretar, comunicar y tomar mejores decisiones con datos."
            items={["Data Literacy", "Data Driven", "Toma decisiones con datos", "Visualización de datos"]}
          />
          <CapCard
            tone="blue" icon={CU_I.globe} title="Estrategia digital"
            desc="Comprende la lógica del entorno digital y diseña mejores estrategias de presencia, comunicación y negocio."
            items={["La Ola Digital", "Estrategia en Internet", "Estrategia de comunicación", "Ecommerce para fabricantes"]}
          />
          <CapCard
            tone="purp" icon={CU_I.bookOpen} title="Aprendizaje"
            desc="Construye un método para aprender mejor y adaptarte a un entorno que cambia constantemente."
            items={["Aprendizaje continuo", "Métodos y hábitos", "Sistema personal de aprendizaje"]}
          />
        </div>
        <div className="cu-cta-row">
          <a href="#" className="cu-cta-outline">
            Ver todo el catálogo de cursos {CU_I.arrowRight}
          </a>
        </div>
      </div>
    </section>
  );
}

// --- Tres formas de aprender ---
function WayCard({ icon, title, sub, desc, items, ctaLabel, schools, schoolsFoot, ctaOutline }) {
  return (
    <article className="cu-way">
      <div className="cu-way-head">
        <span className="cu-way-ic">{icon}</span>
        <div className="cu-way-titles">
          <h3 className="cu-way-title">{title}</h3>
          <span className="cu-way-sub">{sub}</span>
        </div>
      </div>
      <p className="cu-way-desc">{desc}</p>

      {items ? (
        <ul className="cu-way-list">
          {items.map((it, i) => (
            <li key={i}>
              <span className="check">{CU_I.checkSmall}</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {schools ? (
        <React.Fragment>
          <div className="cu-schools-logos">
            {schools.map((s, i) => (
              <span className="cu-school-logo" key={i}>{s}</span>
            ))}
          </div>
          <p className="cu-schools-foot">{schoolsFoot}</p>
        </React.Fragment>
      ) : null}

      <a href="#" className={`cu-way-cta ${ctaOutline ? "outline" : ""}`} style={ctaLabel ? null : {display:"none"}}>
        {ctaLabel} {CU_I.arrowRight}
      </a>
    </article>
  );
}

function TresFormas() {
  return (
    <section className="cu-ways-wrap">
      <div className="container cu-section">
        <CuSectionHead eyebrow="Tres formas de aprender conmigo" title="Elige cómo quieres aprender"/>
        <div className="cu-ways">
          <WayCard
            icon={CU_I.laptop}
            title="1. Aprende a tu ritmo"
            sub="Cursos online"
            desc="Accede a cursos individuales o entra en la suscripción VIP para desbloquear todos los contenidos, actualizaciones, retos y acceso a MyTutor."
            items={[
              "Cursos individuales",
              "Suscripción VIP",
              "Acceso 24/7",
              "MyTutor incluido en la suscripción",
            ]}
            ctaLabel="Explorar cursos online"
          />
          <WayCard
            icon={CU_I.cap}
            title="2. Aprende en escuelas"
            sub="Y programas executive"
            desc="Imparto formación y colaboro como profesor en escuelas de negocio, universidades y programas executive."
            schools={[
              <span className="stack"><strong>EAE</strong><small>Business School</small></span>,
              <span className="stack"><strong>upf.</strong><small>Universitat Pompeu Fabra</small></span>,
              <strong style={{fontStyle:"italic"}}>isdi</strong>,
              <strong style={{letterSpacing:".05em"}}>ELISAVA</strong>,
              <strong style={{letterSpacing:".02em"}}>· IED</strong>,
              <strong style={{letterSpacing:".05em"}}>FOXIZE</strong>,
            ]}
            schoolsFoot="Y otras instituciones y programas de formación."
            ctaLabel=""
            ctaOutline
          />
          <WayCard
            icon={CU_I.people}
            title="3. Llevo estos programas"
            sub="A tu empresa"
            desc="Diseño programas a medida para equipos que quieren aplicar la IA, mejorar su cultura de datos o acelerar su transformación digital."
            items={[
              "Workshops y talleres",
              "Programas corporativos",
              "Sesiones executive",
              "Hackathons y retos prácticos",
            ]}
            ctaLabel="Te llevo a los programas"
          />
        </div>
        <div className="cu-cta-row">
          <a href="#" className="cu-cta-outline">
            Ver los cursos {CU_I.arrowRight}
          </a>
        </div>
      </div>
    </section>
  );
}

// --- Contact strip ---
function ContactStrip() {
  return (
    <section className="cu-contact">
      <div className="container cu-contact-inner">
        <span className="cu-contact-ic">{CU_I.chat}</span>
        <p className="cu-contact-text">
          ¿Dudas sobre qué camino es el adecuado para ti<br/>
          o para tu equipo? Hablemos.
        </p>
        <a href="#" className="cu-cta-outline">
          Contactar conmigo {CU_I.arrowRight}
        </a>
      </div>
    </section>
  );
}

// ===== App =====
const CU_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#E5B016",
  "activeStep": "crea"
}/*EDITMODE-END*/;

const CU_PALETTES = {
  arena:   { bg:"#F2EDE6", bgSoft:"#EAE3D6", paper:"#FAFAF8", rule:"#DCD5C5", rule2:"#E5E7EB" },
  blanco:  { bg:"#FAFAF8", bgSoft:"#F2EDE6", paper:"#FFFFFF", rule:"#E5E7EB", rule2:"#D6E4F2" },
  azul:    { bg:"#D6E4F2", bgSoft:"#C8DAEC", paper:"#FAFAF8", rule:"#B7CCE4", rule2:"#D6E4F2" },
  gris:    { bg:"#E5E7EB", bgSoft:"#DADCE2", paper:"#FAFAF8", rule:"#C7CAD1", rule2:"#D6E4F2" },
};

function App() {
  const t = useTweaks(CU_TWEAK_DEFAULTS);
  useScrolledHeader();

  React.useEffect(() => {
    const root = document.documentElement;
    const p = CU_PALETTES[t.palette] || CU_PALETTES.arena;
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
      <CuBreadcrumbs/>
      <main id="main">
        <CursosHero/>
        <MapaContenidos/>
        <CapacidadesComplementarias/>
        <TresFormas/>
        <ContactStrip/>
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
            options={["#E5B016","#E69020","#FFC72C","#2F5FA7"]}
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
