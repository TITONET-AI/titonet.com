// ===== Business page — content & sections =====
// Reuses Header, Footer, Newsletter, CookieBanner from components.jsx.

// --- Breadcrumbs ---
function BzBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <span aria-current="page">Business</span>
    </nav>
  );
}

// --- Hero ---
function BzHeroPhoto() {
  return (
    <div className="bz-hero-photo">
      <svg className="grid-overlay" viewBox="0 0 100 60" preserveAspectRatio="none">
        {Array.from({length:9}).map((_,i)=>(
          <line key={`v${i}`} x1={(i+1)*10} y1="0" x2={(i+1)*10} y2="60" stroke="rgba(214,228,242,.08)" strokeWidth="0.15"/>
        ))}
        {Array.from({length:5}).map((_,i)=>(
          <line key={`h${i}`} x1="0" y1={(i+1)*10} x2="100" y2={(i+1)*10} stroke="rgba(214,228,242,.08)" strokeWidth="0.15"/>
        ))}
      </svg>
      <div className="frame-corners">
        <span className="tl"/><span className="tr"/><span className="bl"/><span className="br"/>
      </div>
      <div className="photo-meta">
        <span className="type">Retrato · Trabajo</span>
        <span className="cap">oficina · luz natural · 16:10</span>
      </div>
      <div className="photo-bottom">
        <span className="principle">Construcción real</span>
      </div>
    </div>
  );
}

function BusinessHero() {
  return (
    <section className="ac-hero">
      <div className="container ac-hero-grid">
        <div className="ac-hero-text">
          <span className="eyebrow ac-eyebrow">Business</span>
          <h1 className="h-display ac-title">
            Construcción<br/>y negocio
          </h1>
          <p className="ac-lede">
            Proyectos y empresas donde he aplicado estrategia
            digital, datos e inteligencia artificial para crear
            valor real y escalable.
          </p>
          <span className="ac-rule"/>
        </div>
        <BzHeroPhoto/>
      </div>
    </section>
  );
}

// --- Foxize: feature project ---
function FoxizeDevices() {
  return (
    <div className="bz-devices" aria-hidden="true">
      <div className="bz-laptop">
        <div className="bz-screen">
          <div className="bz-screen-side">
            <span className="foxize-mark">foxize</span>
            <span className="side-item active"><span className="sq"/>Esenciales</span>
            <span className="side-item"><span className="sq"/>Frontera</span>
            <span className="side-item active"><span className="sq"/>Aterriza</span>
            <span className="side-item"><span className="sq"/>Explora</span>
            <span className="side-item"><span className="sq"/>Suma</span>
            <span className="side-item"><span className="sq"/>Lidera</span>
          </div>
          <div className="bz-screen-main">
            <span className="bz-screen-greet">Hola, ¿qué quieres aprender hoy?</span>
            <div className="bz-screen-search">Buscar contenido, cursos, rutas…</div>
            <span className="bz-screen-label">Mis rutas</span>
            <div className="bz-screen-rutas">
              <div className="ruta">
                <span className="t">Data para decisiones</span>
                <div className="bar"><i style={{width:"60%"}}/></div>
                <div className="pct"><span>60%</span><span>5%</span></div>
              </div>
              <div className="ruta">
                <span className="t">IA aplicada</span>
                <div className="bar"><i style={{width:"45%"}}/></div>
                <div className="pct"><span>45%</span><span>0%</span></div>
              </div>
              <div className="ruta">
                <span className="t">Productividad digital</span>
                <div className="bar"><i className="amber" style={{width:"30%"}}/></div>
                <div className="pct"><span>30%</span><span>0%</span></div>
              </div>
            </div>
            <span className="bz-screen-label">Cursos recomendados</span>
            <div className="bz-screen-cursos">
              <div className="curso"><div className="swatch"/>Análisis de datos con Python</div>
              <div className="curso"><div className="swatch"/>ChatGPT para profesionales</div>
              <div className="curso"><div className="swatch"/>Visualización con Power BI</div>
            </div>
          </div>
        </div>
      </div>
      <div className="bz-phone">
        <div className="bz-phone-screen">
          <span className="bz-phone-mark">foxize</span>
          <span className="bz-phone-label">Mi progreso</span>
          <div className="bz-phone-progress"><span>75%</span><span>75%</span></div>
          <div className="bz-phone-bar"><i/></div>
          <span className="bz-phone-label" style={{marginTop:6}}>Continuar aprendiendo</span>
          <div className="bz-phone-card">
            <div className="ic-row"><span className="ic"/></div>
            <span className="ttl">Introducción a los modelos de lenguaje</span>
            <span className="meta">25 min</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FoxizeSection() {
  return (
    <section className="bz-foxize-wrap">
      <div className="container bz-foxize">
        <div className="bz-foxize-text">
          <span className="eyebrow bz-foxize-eyebrow">Proyecto actual y core</span>
          <h2 className="bz-foxize-title">Foxize</h2>
          <p className="bz-foxize-lede">
            Plataforma SaaS de aprendizaje y desarrollo profesional
            centrada en habilidades digitales, datos e inteligencia artificial.
          </p>

          <div className="bz-foxize-pillars">
            <div className="pillar-mini">
              <div className="icon-row">{I.cap}</div>
              <h4>Formación aplicada al trabajo real</h4>
            </div>
            <div className="pillar-mini">
              <div className="icon-row">{I.chart}</div>
              <h4>Sistema continuo de aprendizaje</h4>
            </div>
            <div className="pillar-mini">
              <div className="icon-row">{I.relation}</div>
              <h4>Conexión entre conocimiento y decisión</h4>
            </div>
          </div>

          <p className="bz-foxize-body">
            En Foxize ayudamos a profesionales y organizaciones a desarrollar
            las competencias que necesitan para adaptarse, decidir y crecer
            en un entorno digital en constante cambio.
          </p>

          <div className="bz-role-label">Mi rol</div>
          <div className="bz-role-list">
            <span>Fundador</span><span>Dirección</span><span>Desarrollo de producto</span>
          </div>

          <a href="https://foxize.com" target="_blank" rel="noopener" className="btn-navy">
            Ver Foxize {I.arrow}
          </a>
        </div>

        <FoxizeDevices/>
      </div>
    </section>
  );
}

// --- Otros proyectos ---
function ProjectCard({ logo, name, lines, link }) {
  return (
    <article className="bz-project">
      <div className={`bz-project-logo ${logo.cls}`}>
        {logo.content}
      </div>
      <div className="bz-project-body">
        <h3 className="bz-project-title">{name}</h3>
        {lines.map((l,i) => <p key={i} className="bz-project-desc">{l}</p>)}
        <a href={link || "#"} className="bz-project-link">Ver proyecto {I.arrow}</a>
      </div>
    </article>
  );
}

function ProjectsSection() {
  return (
    <section className="container bz-projects">
      <h3 className="bz-projects-label">Otros proyectos</h3>
      <div className="bz-projects-grid">
        <ProjectCard
          logo={{cls:"seisgrados", content:<><span className="lg-1">seis</span><span className="lg-2">grados</span></>}}
          name="Seisgrados"
          link="Seisgrados.html"
          lines={[
            "Agencia digital especializada en marketing y desarrollo.",
            "+2M€ facturación · Clientes como Toyota, Bacardí, Avanza, Cepsa.",
          ]}
        />
        <ProjectCard
          logo={{cls:"teleprix", content:<><span className="lg-1">tele</span><span className="lg-1">prix</span></>}}
          name="Teleprix"
          lines={[
            "Operador de telecomunicaciones internacional.",
            "Presencia en Francia, Brasil y México. Enfoque en innovación y experiencia de cliente.",
          ]}
        />
        <ProjectCard
          logo={{cls:"rentingcar", content:<><span className="lg-1">renting</span><span className="lg-2">car</span></>}}
          name="Renting Car"
          lines={[
            "Proyecto en el sector de movilidad y servicios digitales.",
            "Liderazgo en marketing, desarrollo de negocio y tecnología.",
          ]}
        />
      </div>
    </section>
  );
}

// --- Aprendizajes clave ---
function LearningsStrip() {
  return (
    <section className="container">
      <div className="bz-strip">
        <div className="bz-strip-head">
          <div className="bz-strip-ic">{I.bulb}</div>
          <h3 className="bz-strip-title">Aprendizajes clave</h3>
        </div>
        <div className="bz-strip-item">
          El conocimiento solo tiene valor cuando se integra en sistemas de trabajo.
        </div>
        <div className="bz-strip-item">
          Los datos no transforman nada si no cambian decisiones.
        </div>
        <div className="bz-strip-item">
          La tecnología escala, pero la organización define el impacto.
        </div>
      </div>
    </section>
  );
}

// --- Todo converge en Foxize + stats ---
function ConvergeSection() {
  return (
    <section className="container">
      <div className="bz-strip bz-converge">
        <div className="bz-strip-head">
          <div className="bz-strip-ic">{I.target}</div>
          <h3 className="bz-strip-title">Todo converge en Foxize</h3>
        </div>
        <div className="bz-converge-body">
          Hoy, Foxize es la síntesis de estos aprendizajes:
          <strong> una plataforma donde el conocimiento, los datos y la
          inteligencia artificial se integran en el trabajo real</strong> para
          generar impacto medible.
        </div>
        <div className="bz-converge-stats">
          <div className="bz-stat">
            <span className="n">+200K</span>
            <span className="l">Usuarios formados</span>
          </div>
          <div className="bz-stat">
            <span className="n">+500</span>
            <span className="l">Empresas</span>
          </div>
          <div className="bz-stat">
            <span className="n">+1.000</span>
            <span className="l">Cursos y recursos</span>
          </div>
        </div>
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
      <BzBreadcrumbs/>
      <main id="main">
        <BusinessHero/>
        <FoxizeSection/>
        <ProjectsSection/>
        <LearningsStrip/>
        <ConvergeSection/>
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
        <TweakSection title="Acento (insight)">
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
