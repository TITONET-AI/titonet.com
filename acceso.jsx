// ===== Acceso (Qué somos) — los tres niveles =====
// Desconocidos · Conocidos · Cómplices

const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakSelect } = window;

// --- Breadcrumbs ---
function AcBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <span aria-current="page">Qué somos</span>
    </nav>
  );
}

// --- Hero ---
function AcHero() {
  return (
    <section className="acceso-hero">
      <div className="container acceso-hero-inner">
        <span className="eyebrow acceso-hero-eyebrow">Acceso · niveles</span>
        <h1 className="acceso-h1">
          ¿Y tú y yo <em>qué somos?</em>
        </h1>
        <div className="acceso-hero-lede">
          <p className="acceso-hero-lede-lead">
            Llevo más de 25 años escribiendo, enseñando y compartiendo ideas.
          </p>
          <p>
            Durante este tiempo han pasado miles de personas por aquí. Algunas han
            leído un artículo y han seguido su camino. Otras vuelven de vez en cuando.
            Y unas pocas han decidido quedarse más cerca y apoyar el proyecto.
          </p>
          <p>
            Por eso he organizado Titonet en <strong>tres niveles de relación</strong>.
          </p>
          <p className="acceso-hero-lede-close">Tú decides cuál tiene más sentido para ti.</p>
        </div>
      </div>
    </section>
  );
}

// --- Una columna por nivel ---
function LevelCard({ n, name, tagline, desc, includes, footnote, cta, variant }) {
  return (
    <article className={`acceso-level acceso-level-${variant}`}>
      <header className="acceso-level-head">
        <span className="acceso-level-n">{n}</span>
        <span className="acceso-level-tag">{tagline}</span>
      </header>

      <h2 className="acceso-level-name">{name}</h2>
      <p className="acceso-level-desc">{desc}</p>

      <div className="acceso-level-divider" aria-hidden="true"/>

      <ul className="acceso-level-list">
        {includes.map((it, i) => (
          <li key={i} className={it.locked ? "is-locked" : ""}>
            {it.locked
              ? <span className="acceso-level-ic" aria-hidden="true">{I.lock}</span>
              : <span className="acceso-level-ic acceso-level-ic-on" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M4 8.5l3 3 5-6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
            }
            <span className="acceso-level-text">{it.t}</span>
          </li>
        ))}
      </ul>

      <footer className="acceso-level-foot">
        {footnote ? <p className="acceso-level-footnote">{footnote}</p> : null}
        {cta ? (
          <a className={cta.kind === "primary" ? "btn-primary" : "btn-navy"} href={cta.href}>
            {cta.label} {I.arrow}
          </a>
        ) : (
          <span className="acceso-level-here" aria-hidden="true">
            <span className="dot"/>Estás aquí
          </span>
        )}
      </footer>
    </article>
  );
}

function AcLevels() {
  return (
    <section className="container acceso-levels-wrap" aria-labelledby="acceso-levels-title">
      <div className="section-label">
        <span className="eyebrow" id="acceso-levels-title">Los tres niveles</span>
        <span className="acceso-levels-hint">De menor a mayor compromiso. Sin sorpresas.</span>
      </div>

      <div className="acceso-levels">
        <LevelCard
          variant="anon"
          n="01"
          tagline="Por defecto"
          name="Desconocidos"
          desc="Puedes navegar por la web y leer lo público. Pero como no sé si eres humano o máquina, tendrás algunas restricciones."
          includes={[
            { t: "Artículos públicos" },
            { t: "Mapa de temas y Perfil ABC" },
            { t: "Lectura sin newsletter ni cookies obligatorias" },
          ]}
          footnote="No te pido nada. Tampoco te puedo dar mucho más."
          cta={null}
        />

        <LevelCard
          variant="known"
          n="02"
          tagline="Recomendado"
          name="Conocidos"
          desc="Te registras con tu email — gratis — y empiezas a graduar tus preferencias. A partir de ahí, el site empieza a hablarte a ti."
          includes={[
            { t: "Todo lo de Desconocidos" },
            { t: "Feed personalizado por temas" },
            { t: "Guardar artículos, cursos y libros" },
            { t: "Seguir temas y recibir avisos" },
            { t: "Historial de lo leído" },
          ]}
          footnote="Gratis para siempre. Sin trucos ni upsell escondido."
          cta={{ kind: "primary", label: "Registrarme", href: "Entrar.html#crear" }}
        />

        <LevelCard
          variant="vip"
          n="03"
          tagline="Cómplices"
          name="Cómplices"
          desc="Si lo que hago te aporta y quieres apoyarlo, te invito a hacerte cómplice. 99 €/año — y mi más profundo agradecimiento."
          includes={[
            { t: "Todo lo de Conocidos" },
            { t: "Artículos exclusivos" },
            { t: "Cursos completos" },
            { t: "Libros y guías completas" },
            { t: "Sesiones en directo" },
          ]}
          footnote="Cancela cuando quieras. Sin permanencias."
          cta={{ kind: "primary", label: "Apoyo a Titonet — 99 €/año", href: "PerfilABC.html#vip" }}
        />
      </div>
    </section>
  );
}

// --- Pequeña sección con voz ---
function AcVoice() {
  return (
    <section className="acceso-voice-wrap">
      <div className="container acceso-voice">
        <div className="acceso-voice-rule" aria-hidden="true"/>
        <blockquote className="acceso-voice-q">
          <p>
            <em>Sé que pedir registro es un peaje.</em> Lo entiendo. Pero
            sin saber un poco quién eres, no puedo darte algo mejor que
            otra web genérica más. Tres niveles. Tú eliges.
          </p>
          <footer className="acceso-voice-author">
            — Fernando <span className="acceso-voice-handle">(@titonet)</span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

// --- FAQ corta ---
function AcFaq() {
  const items = [
    {
      q: "¿Qué pasa si solo quiero leer y no registrarme?",
      a: "Perfecto. Sigues como Desconocido y puedes leer todo lo público. No vas a recibir ningún pop-up agresivo cada cinco párrafos."
    },
    {
      q: "¿Por qué cobras 99 €/año por VIP?",
      a: "Porque mantener artículos, cursos y libros con esta profundidad lleva tiempo, y prefiero que lo sostengáis quienes los usáis a vivir de patrocinios que condicionarían lo que escribo."
    },
    {
      q: "¿Puedo cancelar VIP cuando quiera?",
      a: "Sí. Sin permanencias ni penalizaciones. Si te das de baja, mantienes el nivel Conocido para siempre."
    },
    {
      q: "¿Qué hacéis con mis datos?",
      a: "Email y temas que sigues. Nada más. No los compartimos, no los vendemos, y los usamos solo para personalizar lo que ves aquí."
    },
  ];
  return (
    <section className="container acceso-faq-wrap">
      <div className="section-label">
        <span className="eyebrow">Preguntas honestas</span>
      </div>
      <div className="acceso-faq">
        {items.map((it, i) => (
          <details key={i} className="acceso-faq-item">
            <summary>
              <span className="acceso-faq-q">{it.q}</span>
              <span className="acceso-faq-mark" aria-hidden="true">
                <svg viewBox="0 0 14 14"><path d="M3 7h8M7 3v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
              </span>
            </summary>
            <p className="acceso-faq-a">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

// --- Tweak defaults ---
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#E5B016"
}/*EDITMODE-END*/;

const PALETTES = {
  arena:  { bg:"#F2EDE6", bgSoft:"#EAE3D6", paper:"#FAFAF8", rule:"#D9D2C2", rule2:"#E5E7EB" },
  blanco: { bg:"#FAFAF8", bgSoft:"#F2EDE6", paper:"#FFFFFF", rule:"#E5E7EB", rule2:"#EDEFF2" },
  azul:   { bg:"#E8EFF7", bgSoft:"#D6E4F2", paper:"#FAFAF8", rule:"#B6CFE0", rule2:"#D6E4F2" },
  gris:   { bg:"#EFEFEF", bgSoft:"#E5E7EB", paper:"#FAFAF8", rule:"#D9D9D9", rule2:"#E5E7EB" },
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
      <AcBreadcrumbs/>
      <main id="main">
        <AcHero/>
        <AcLevels/>
        <AcVoice/>
        <AcFaq/>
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
            options={["#E5B016","#FFC72C","#2F5FA7","#0B1D3A"]}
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
