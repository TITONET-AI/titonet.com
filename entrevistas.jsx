// ===== Entrevistas — colección de vídeos (YouTube) =====
// Reutiliza Header, Footer, Newsletter, CookieBanner de components.jsx.
// Miniaturas REALES de YouTube + embed en lightbox. Los 6 IDs son vídeos
// reales aportados por el usuario (entrevistas 1–6). Título/anfitrión/tema
// de las nº4 y nº5 vienen del propio vídeo de YouTube; la nº6 (sUp3oT-dhJs)
// no estaba indexada, así que su texto sigue PROVISIONAL — confirmar.
// Las duraciones son aproximadas salvo confirmación.

// --- Breadcrumbs ---
function IvBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <span aria-current="page">Entrevistas</span>
    </nav>
  );
}

// --- Hero compacto (mismo lenguaje que Artículos) ---
function IvHero({ total }) {
  return (
    <section className="ar-banner">
      <div className="container ar-banner-inner">
        <div className="ar-banner-left">
          <span className="eyebrow ar-banner-eyebrow">Sección</span>
          <h1 className="ar-banner-title">Entrevistas</h1>
        </div>
        <p className="ar-banner-lede">
          Conversaciones y apariciones en medios sobre IA, datos
          y estrategia digital. Charlas largas, podcasts y mesas — en vídeo.
        </p>
        <aside className="iv-banner-aside" aria-hidden="true">
          <span className="iv-banner-count">{total}</span>
          <span className="iv-banner-meta">
            <span className="iv-banner-line">conversaciones</span>
            <span className="iv-banner-src">{I.yt} en vídeo</span>
          </span>
        </aside>
      </div>
    </section>
  );
}

// --- Filtros: tema (chips) + año (select) ---
const TOPICS = [
  { id: "all",    label: "Todas" },
  { id: "IA",     label: "IA" },
  { id: "Datos",  label: "Datos" },
  { id: "Estrategia", label: "Estrategia" },
  { id: "Formación",  label: "Formación" },
];

function IvFilters({ topic, setTopic, year, setYear, years, total }) {
  return (
    <section className="container ar-filters">
      <div className="ar-filters-row">
        <div className="ar-chips" role="tablist" aria-label="Filtrar por tema">
          {TOPICS.map(c => (
            <button
              key={c.id}
              role="tab"
              aria-selected={topic === c.id}
              className={`ar-chip ${topic === c.id ? "is-on" : ""}`}
              onClick={() => setTopic(c.id)}
            >{c.label}</button>
          ))}
        </div>

        <span className="ar-filter-sep" aria-hidden="true"/>

        <div className="ar-right">
          <div className="ar-sort">
            <label htmlFor="iv-year-sel" className="ar-sort-label">Año</label>
            <div className="ar-select">
              <select id="iv-year-sel" value={year} onChange={e => setYear(e.target.value)}>
                <option value="all">Todos</option>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
              <span className="ar-select-caret" aria-hidden="true">▾</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ar-meta-row">
        <span className="ar-count">
          <strong>{total}</strong> {total === 1 ? "entrevista" : "entrevistas"}
        </span>
      </div>
    </section>
  );
}

// --- Datos (provisionales · confirmar) ---
// id = YouTube video id · start = segundo de inicio opcional
const INTERVIEWS = [
  // ——— 1ª–3ª · vídeos aportados (IDs reales) ———
  { id:"ikJFarNDhYc", start:167, topic:"IA", year:2025, dur:"1:12:40",
    title:"El verdadero impacto de la IA está en cómo rediseñamos el trabajo",
    host:"Marc Vidal", show:"Programa por confirmar",
    desc:"Una conversación larga sobre por qué la mayoría de iniciativas de IA fallan: se quedan en la herramienta y no tocan el trabajo." },
  { id:"oXrXR4nqDgo", topic:"Estrategia", year:2024, dur:"48:15",
    title:"Estrategia digital: de proyectos sueltos a sistemas que conectan",
    host:"Anfitrión por confirmar", show:"Programa por confirmar",
    desc:"Qué diferencia a las organizaciones que avanzan de las que solo se mueven, y cómo pasar de la visión al plan." },
  { id:"6KQ_W_mqbIg", topic:"Datos", year:2024, dur:"36:02",
    title:"¿Para qué quieres los datos si no les haces caso?",
    host:"Anfitrión por confirmar", show:"Programa por confirmar",
    desc:"Tener datos no transforma nada por sí solo. El valor aparece cuando cambian cómo se decide." },
  // ——— 4ª · El día a día del innovador (Innolandia) ———
  { id:"R3AAlsjECTA", topic:"Datos", year:2024, dur:"52:10",
    title:"El mundo de los datos: tenerlos no basta, hay que hacerles caso",
    host:"Ángel Alba", show:"El día a día del innovador · Innolandia",
    desc:"Conversación de podcast sobre cómo las organizaciones pasan de acumular datos a decidir con ellos, y por qué ahí está la verdadera ventaja." },

  // ——— 5ª · EVOLUTION Talks ———
  { id:"Kfe5WiHgyao", start:42, topic:"Estrategia", year:2021, dur:"24:30",
    title:"Transformación digital: cuáles son los pilares y por dónde empezar",
    host:"EVOLUTION Talks", show:"EVOLUTION Talks",
    desc:"Nadie duda de que estamos en plena transformación digital, pero el concepto confunde. Aquí, los pilares básicos y cómo aterrizarlos." },

  // ——— 6ª · texto PROVISIONAL (vídeo no indexado, confirmar) ———
  { id:"sUp3oT-dhJs", start:446, topic:"IA", year:2025, dur:"41:20",
    title:"Título por confirmar",
    host:"Anfitrión por confirmar", show:"Programa por confirmar",
    desc:"Descripción provisional: confirmar tema, anfitrión y resumen de esta conversación." },
];

// --- Tarjeta de vídeo ---
function IvCard({ item, onPlay }) {
  const max = `https://img.youtube.com/vi/${item.id}/maxresdefault.jpg`;
  const hq  = `https://img.youtube.com/vi/${item.id}/hqdefault.jpg`;
  return (
    <article className="iv-card">
      <button
        className="iv-thumb"
        onClick={() => onPlay(item)}
        aria-label={`Reproducir entrevista: ${item.title}`}
      >
        <img
          className="iv-thumb-img"
          src={max}
          onError={(e) => { if (e.currentTarget.src !== hq) e.currentTarget.src = hq; }}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="iv-thumb-shade" aria-hidden="true"/>
        {/* marco editorial del sistema */}
        <span className="iv-frame" aria-hidden="true">
          <span className="fc tl"/><span className="fc tr"/><span className="fc bl"/><span className="fc br"/>
        </span>
        <span className="iv-play" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>
        </span>
        <span className="iv-dur" aria-hidden="true">{item.dur}</span>
      </button>
      <div className="iv-body">
        <span className="iv-cat">{item.topic}</span>
        <h3 className="iv-title">{item.title}</h3>
        <p className="iv-desc">{item.desc}</p>
        <div className="iv-foot">
          <span className="iv-meta">
            <span className="iv-host">con {item.host}</span>
            <span className="iv-dot">·</span>
            <span className="iv-year">{item.year}</span>
          </span>
          <button className="iv-cta" onClick={() => onPlay(item)} aria-label={`Ver: ${item.title}`}>
            Ver entrevista <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

// --- Lightbox (embed) ---
function IvLightbox({ item, onClose }) {
  React.useEffect(() => {
    if (!item) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("iv-modal-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("iv-modal-open");
    };
  }, [item, onClose]);

  if (!item) return null;
  const params = `autoplay=1&rel=0&modestbranding=1${item.start ? `&start=${item.start}` : ""}`;
  const src = `https://www.youtube-nocookie.com/embed/${item.id}?${params}`;

  return (
    <div className="iv-lightbox" role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="iv-lb-backdrop" onClick={onClose}/>
      <div className="iv-lb-inner">
        <button className="iv-lb-close" onClick={onClose} aria-label="Cerrar vídeo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19L19 5" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round"/></svg>
          <span>Cerrar</span>
        </button>
        <div className="iv-lb-player">
          <iframe
            src={src}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="iv-lb-caption">
          <span className="iv-lb-cat">{item.topic} · {item.year}</span>
          <h2 className="iv-lb-title">{item.title}</h2>
          <p className="iv-lb-host">con {item.host}{item.show ? ` — ${item.show}` : ""}</p>
        </div>
      </div>
    </div>
  );
}

function IvGrid({ items, onPlay }) {
  return (
    <section className="container iv-grid-wrap">
      {items.length === 0 ? (
        <div className="ar-empty">
          <p>No hay entrevistas que coincidan con ese filtro.</p>
          <p className="ar-empty-sub">Prueba con otro tema o cambia el año.</p>
        </div>
      ) : (
        <div className="iv-grid">
          {items.map((it, i) => <IvCard key={i} item={it} onPlay={onPlay}/>)}
        </div>
      )}
    </section>
  );
}

// ===== App =====
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#FFC72C",
  "columns": "three",
  "density": "compact"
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

  const [topic, setTopic] = React.useState("all");
  const [year, setYear] = React.useState("all");
  const [active, setActive] = React.useState(null);

  const years = React.useMemo(
    () => [...new Set(INTERVIEWS.map(i => i.year))].sort((a,b) => b - a),
    []
  );

  const list = INTERVIEWS.filter(i => {
    const okTopic = topic === "all" || i.topic === topic;
    const okYear = year === "all" || String(i.year) === String(year);
    return okTopic && okYear;
  });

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
    root.setAttribute("data-iv-cols", t.columns || "three");
    root.setAttribute("data-density", t.density || "compact");
  }, [t.palette, t.headlineFont, t.uiFont, t.accent, t.columns, t.density]);

  return (
    <React.Fragment>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <Header/>
      <IvBreadcrumbs/>
      <main id="main">
        <IvHero total={INTERVIEWS.length}/>
        <IvFilters
          topic={topic} setTopic={setTopic}
          year={year} setYear={setYear}
          years={years}
          total={list.length}
        />
        <IvGrid items={list} onPlay={setActive}/>
      </main>
      <Newsletter/>
      <Footer/>
      <CookieBanner/>
      <IvLightbox item={active} onClose={() => setActive(null)}/>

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
        <TweakSection title="Columnas">
          <TweakRadio
            value={t.columns}
            onChange={v => t.setTweak("columns", v)}
            options={[
              {value:"two",   label:"2"},
              {value:"three", label:"3"},
            ]}
          />
        </TweakSection>
        <TweakSection title="Densidad de tarjetas">
          <TweakRadio
            value={t.density}
            onChange={v => t.setTweak("density", v)}
            options={[
              {value:"compact",  label:"Compacta"},
              {value:"spacious", label:"Amplia"},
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
