// ===== Articles page — listado con filtros, paginación y CTA Substack =====
// Reutiliza Header, Footer, Newsletter, CookieBanner de components.jsx.

// --- Breadcrumbs ---
function ArBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <span aria-current="page">Artículos</span>
    </nav>
  );
}

// --- Hero compacto: banner editorial con imagen ---
function ArBannerImage() {
  return (
    <div className="ar-banner-photo has-img" aria-hidden="true">
      <img className="ar-banner-img" src="brand/article-hero-grid.png" alt=""/>
      <div className="ar-banner-photo-frame">
        <span className="fc tl"/><span className="fc tr"/><span className="fc bl"/><span className="fc br"/>
      </div>
      <span className="ar-banner-photo-type">Cuaderno · Sistema Titonet</span>
    </div>
  );
}

function ArticlesHero() {
  return (
    <section className="ar-banner">
      <div className="container ar-banner-inner">
        <div className="ar-banner-left">
          <span className="eyebrow ar-banner-eyebrow">Sección</span>
          <h1 className="ar-banner-title">Artículos</h1>
        </div>
        <p className="ar-banner-lede">
          Ideas, análisis y frameworks sobre IA, datos
          y estrategia digital aplicada al trabajo real.
        </p>
        <ArBannerImage/>
      </div>
    </section>
  );
}

// --- Filtros (categoría + estado + orden) ---
const CATS = [
  { id: "all",     label: "Todos" },
  { id: "ia",      label: "IA" },
  { id: "data",    label: "Data" },
  { id: "digital", label: "Digital" },
  { id: "form",    label: "Formación" },
  { id: "bz",      label: "Business" },
];
const STATUS = [
  { id: "all",     label: "Todos los artículos" },
  { id: "open",    label: "Abiertos" },
  { id: "vip",     label: "VIP" },
];

function ArFilters({ cat, setCat, status, setStatus, sort, setSort, view, setView, total }) {
  return (
    <section className="container ar-filters">
      <div className="ar-filters-row">
        {/* Chips de categoría */}
        <div className="ar-chips" role="tablist" aria-label="Filtrar por categoría">
          {CATS.map(c => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              className={`ar-chip ${cat === c.id ? "is-on" : ""}`}
              onClick={() => setCat(c.id)}
            >{c.label}</button>
          ))}
        </div>

        <span className="ar-filter-sep" aria-hidden="true"/>

        {/* Tabs de estado */}
        <div className="ar-tabs" role="tablist" aria-label="Filtrar por estado">
          {STATUS.map(s => (
            <button
              key={s.id}
              role="tab"
              aria-selected={status === s.id}
              className={`ar-tab ${status === s.id ? "is-on" : ""}`}
              onClick={() => setStatus(s.id)}
            >{s.label}</button>
          ))}
        </div>

        {/* Vista + Orden */}
        <div className="ar-right">
          <div className="ar-view" role="group" aria-label="Cambiar vista">
            <button
              className={`ar-view-btn ${view === "grid" ? "is-on" : ""}`}
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              aria-label="Vista en cuadrícula con fotos"
              title="Vista con fotos"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
              </svg>
              <span>Fotos</span>
            </button>
            <button
              className={`ar-view-btn ${view === "list" ? "is-on" : ""}`}
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              aria-label="Vista en listado"
              title="Vista en listado"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
              <span>Listado</span>
            </button>
          </div>
          <div className="ar-sort">
            <label htmlFor="ar-sort-sel" className="ar-sort-label">Ordenar</label>
            <div className="ar-select">
              <select id="ar-sort-sel" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="recent">Recientes</option>
                <option value="popular">Más leídos</option>
                <option value="long">Lectura larga</option>
                <option value="short">Lectura breve</option>
              </select>
              <span className="ar-select-caret" aria-hidden="true">▾</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ar-meta-row">
        <span className="ar-count">
          <strong>{total}</strong> artículos · página <strong>1</strong> de <strong>12</strong>
        </span>
      </div>
    </section>
  );
}

// --- Thumb editorial (placeholder fotográfico) ---
function ArThumb({ kind, img }) {
  // Imagen real del post (campo `imagen` del JSON). Si está vacío → gris neutro.
  if (img !== undefined) {
    return (
      <div className="thumb photo-placeholder ar-thumb" style={{background: "#E5E5E5"}}>
        {img ? (
          <img
            src={img}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
            style={{position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover"}}
          />
        ) : null}
        <div className="photo-frame">
          <span className="frame-corner tl"/>
          <span className="frame-corner tr"/>
          <span className="frame-corner bl"/>
          <span className="frame-corner br"/>
        </div>
      </div>
    );
  }
  const PH = {
    arquitectura: {
      bg: "linear-gradient(160deg, #DCD9D2 0%, #B7B3A8 45%, #6E6A60 100%)",
      label: "Arquitectura · Estructura",
      grid: "rgba(11,29,58,.08)",
      caption: "espiral · escalera · luz cenital",
    },
    montana: {
      bg: "linear-gradient(180deg, #BFC8D4 0%, #6E89AE 45%, #1F3556 100%)",
      label: "Paisaje · Horizonte",
      grid: "rgba(11,29,58,.08)",
      caption: "niebla · capas · escala",
    },
    cuadricula: {
      bg: "linear-gradient(160deg, #C8D2DE 0%, #8FA0B8 55%, #4C6182 100%)",
      label: "Geometría · Repetición",
      grid: "rgba(11,29,58,.1)",
      caption: "azulejo · módulo · rejilla",
    },
    escritorio: {
      bg: "linear-gradient(135deg, #E8E1D2 0%, #BBB09C 55%, #6A5D45 100%)",
      label: "Mesa de trabajo · Datos",
      grid: "rgba(11,29,58,.08)",
      caption: "gráfico · lápiz · gafas · zenital",
    },
    esfera: {
      bg: "radial-gradient(60% 60% at 50% 45%, #DCE3EE 0%, #9AAEC9 45%, #1F3556 100%)",
      label: "Objeto · Esfera",
      grid: "rgba(11,29,58,.1)",
      caption: "objeto · sombra · estudio",
    },
    columnas: {
      bg: "linear-gradient(160deg, #D2D6DE 0%, #8B95A8 50%, #2A3650 100%)",
      label: "Columnata · Perspectiva",
      grid: "rgba(11,29,58,.08)",
      caption: "fuga · ritmo · luz lateral",
    },
    ondas: {
      bg: "radial-gradient(80% 70% at 50% 60%, #DCE3EE 0%, #6E89AE 50%, #1F3556 100%)",
      label: "Onda · Centro",
      grid: "rgba(11,29,58,.1)",
      caption: "concéntrico · expansión · agua",
    },
  };
  const p = PH[kind] || PH.arquitectura;
  return (
    <div className="thumb photo-placeholder ar-thumb" style={{background: p.bg}}>
      <svg className="grid-overlay" viewBox="0 0 100 60" preserveAspectRatio="none">
        {Array.from({length:9}).map((_,i)=>(
          <line key={`v${i}`} x1={(i+1)*10} y1="0" x2={(i+1)*10} y2="60" stroke={p.grid} strokeWidth="0.15"/>
        ))}
        {Array.from({length:5}).map((_,i)=>(
          <line key={`h${i}`} x1="0" y1={(i+1)*10} x2="100" y2={(i+1)*10} stroke={p.grid} strokeWidth="0.15"/>
        ))}
      </svg>
      <div className="photo-frame">
        <span className="frame-corner tl"/>
        <span className="frame-corner tr"/>
        <span className="frame-corner bl"/>
        <span className="frame-corner br"/>
      </div>
      <div className="photo-label-row">
        <span className="photo-type">{p.label}</span>
        <span className="photo-cap">{p.caption}</span>
      </div>
    </div>
  );
}

// --- Tarjeta de artículo (vista fotos) ---
function ArCard({ kind, cat, title, lede, date, read, locked, isNew, img, url }) {
  const href = url || "Article.html";
  return (
    <article className="ar-card">
      <a href={href} className="ar-card-thumb" aria-label={`Leer: ${title}`}>
        <ArThumb kind={kind} img={img}/>
        {locked ? (
          <span className="ar-lock-pill">
            <span className="ar-lock-ic">{I.lock}</span>
            Leer en Substack
          </span>
        ) : null}
        {isNew ? <span className="badge-new ar-badge-new">Nuevo</span> : null}
      </a>
      <div className="ar-card-body">
        <span className={`ar-cat ${locked ? "ar-cat-vip" : ""}`}>{cat}</span>
        <h3 className={`ar-card-title ${locked ? "is-locked" : ""}`}>
          <a href={href} className="ar-title-link">{title}</a>
        </h3>
        <p className="ar-card-lede">{lede}</p>

        <div className="ar-card-foot">
          <span className="ar-card-meta">
            <span className="ar-date">{date}</span>
            <span className="ar-dot">·</span>
            <span className="ar-read">{read} de lectura</span>
            <span className="ar-dot">·</span>
            <span className={`ar-status ${locked ? "is-vip" : ""}`}>{locked ? "Substack" : "Abierto"}</span>
          </span>
          <a href={href} className="ar-card-cta" aria-label={`Leer: ${title}`}>
            {locked ? "Leer en VIP" : "Leer artículo"} <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

// --- Datos reales: posts de @titonet Pills (Substack) ---
const ARTICLES = window.TITONET_POSTS.map((p, i) => {
  const meta = [
    { kind:"arquitectura", cat:"Digital", date:"30/05/26", read:"6 min", isNew:true },
    { kind:"escritorio",   cat:"IA",      date:"28/05/26", read:"5 min" },
    { kind:"cuadricula",   cat:"IA",      date:"18/05/26", read:"7 min" },
    { kind:"montana",      cat:"Business",date:"14/05/26", read:"6 min", locked:true },
    { kind:"escritorio",   cat:"IA",      date:"09/05/26", read:"5 min" },
    { kind:"esfera",       cat:"IA",      date:"02/05/26", read:"4 min" },
    { kind:"columnas",     cat:"IA",      date:"28/04/26", read:"6 min", locked:true },
    { kind:"cuadricula",   cat:"Formación",date:"22/04/26", read:"7 min" },
    { kind:"ondas",        cat:"Data",    date:"15/04/26", read:"6 min", locked:true },
    { kind:"esfera",       cat:"IA",      date:"08/04/26", read:"5 min" },
    { kind:"arquitectura", cat:"IA",      date:"01/04/26", read:"6 min" },
    { kind:"montana",      cat:"Business",date:"25/03/26", read:"5 min", locked:true },
  ][i] || { kind:"arquitectura", cat:"IA", date:"20/03/26", read:"6 min" };
  return {
    id: i + 1,
    title: p.titulo,
    lede: p.subtitulo,
    img: p.imagen,
    url: p.url,
    ...meta,
  };
});

// --- Fila de listado (vista lista) ---
function ArRow({ kind, cat, title, lede, date, read, locked, isNew, img, url }) {
  const href = url || "Article.html";
  return (
    <a href={href} className={`ar-row ${locked ? "is-locked" : ""}`}>
      <div className="ar-row-thumb">
        <ArThumb kind={kind} img={img}/>
        {locked ? (
          <span className="ar-row-lock" aria-hidden="true">{I.lock}</span>
        ) : null}
      </div>
      <div className="ar-row-main">
        <div className="ar-row-meta">
          <span className={`ar-cat ${locked ? "ar-cat-vip" : ""}`}>{cat}</span>
          <span className="ar-row-dot">·</span>
          <span className="ar-row-date">{date}</span>
          <span className="ar-row-dot">·</span>
          <span className="ar-row-read">{read}</span>
          {isNew ? <span className="ar-row-new">Nuevo</span> : null}
        </div>
        <h3 className={`ar-row-title ${locked ? "is-locked" : ""}`}>{title}</h3>
        <p className="ar-row-lede">{lede}</p>
      </div>
      <div className="ar-row-side">
        <span className={`ar-row-status ${locked ? "is-vip" : ""}`}>
          {locked ? "VIP" : "Abierto"}
        </span>
        <span className="ar-row-cta" aria-hidden="true">
          {locked ? "Leer en VIP" : "Leer"} {I.arrow}
        </span>
      </div>
    </a>
  );
}

function ArticlesGrid({ cat, status, view }) {
  const list = ARTICLES.filter(a => {
    const matchCat =
      cat === "all" ||
      (cat === "ia"      && a.cat === "IA") ||
      (cat === "data"    && a.cat === "Data") ||
      (cat === "digital" && a.cat === "Digital") ||
      (cat === "form"    && a.cat === "Formación") ||
      (cat === "bz"      && a.cat === "Business");
    const matchStatus =
      status === "all" ||
      (status === "open" && !a.locked) ||
      (status === "vip"  && a.locked);
    return matchCat && matchStatus;
  });

  return (
    <section className="container ar-grid-wrap">
      {view === "list" ? (
        <div className="ar-list">
          {list.map(a => <ArRow key={a.id} {...a}/>)}
        </div>
      ) : (
        <div className="ar-grid">
          {list.map(a => <ArCard key={a.id} {...a}/>)}
        </div>
      )}
      {list.length === 0 ? (
        <div className="ar-empty">
          <p>No hay artículos que coincidan con ese filtro.</p>
          <p className="ar-empty-sub">Prueba con otra categoría o cambia el estado.</p>
        </div>
      ) : null}
    </section>
  );
}

// --- Strip CTA Substack ---
function SubstackStrip() {
  return (
    <section className="container ar-substack-wrap">
      <div className="ar-substack">
        <div className="ar-substack-mark" aria-hidden="true">
          <span className="ar-substack-s">VIP</span>
        </div>
        <div className="ar-substack-text">
          <p className="ar-substack-title">Algunos artículos son exclusivos para suscriptores VIP.</p>
          <p className="ar-substack-lede">Accede a todo el contenido y análisis por 99 € / año.</p>
        </div>
        <a href="PerfilABC.html#vip" className="btn-navy ar-substack-btn">
          Acceder a VIP {I.arrow}
        </a>
      </div>
    </section>
  );
}

// --- Paginación ---
function Pagination({ page, setPage, total = 12 }) {
  const go = (p) => setPage(Math.min(Math.max(1, p), total));
  // Render 1, 2, 3, 4, 5, …, total
  const pages = [1,2,3,4,5];
  return (
    <nav className="container ar-pagination" aria-label="Paginación">
      <button className="ar-pg-arrow" onClick={() => go(page-1)} aria-label="Anterior">
        <span className="ar-pg-chev left"/>
      </button>
      {pages.map(p => (
        <button
          key={p}
          className={`ar-pg-num ${p === page ? "is-on" : ""}`}
          onClick={() => go(p)}
          aria-current={p === page ? "page" : undefined}
        >{p}</button>
      ))}
      <span className="ar-pg-dots">…</span>
      <button
        className={`ar-pg-num ${page === total ? "is-on" : ""}`}
        onClick={() => go(total)}
      >{total}</button>
      <button className="ar-pg-arrow" onClick={() => go(page+1)} aria-label="Siguiente">
        <span className="ar-pg-chev right"/>
      </button>
    </nav>
  );
}

// ===== App =====
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#FFC72C",
  "density": "compact",
  "defaultView": "grid"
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

  const [cat, setCat] = React.useState("all");
  const [status, setStatus] = React.useState("all");
  const [sort, setSort] = React.useState("recent");
  const [page, setPage] = React.useState(1);
  const [view, setView] = React.useState(t.defaultView || "grid");

  // --- LoginGate: aparece al scroll del 40% del primer artículo de la lista ---
  const [gateVisible, setGateVisible] = React.useState(false);
  const [gateDismissed, setGateDismissed] = React.useState(false);
  React.useEffect(() => {
    if (gateDismissed) return;
    const onScroll = () => {
      const grid = document.querySelector(".ar-grid-wrap");
      if (!grid) return;
      const rect = grid.getBoundingClientRect();
      const triggered = rect.top < window.innerHeight * 0.6;
      setGateVisible(triggered);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [gateDismissed]);
  React.useEffect(() => {
    if (gateVisible && !gateDismissed) document.body.classList.add("has-overlay-gate");
    else document.body.classList.remove("has-overlay-gate");
    return () => document.body.classList.remove("has-overlay-gate");
  }, [gateVisible, gateDismissed]);

  React.useEffect(() => { setView(t.defaultView || "grid"); }, [t.defaultView]);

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
    root.setAttribute("data-density", t.density || "compact");
  }, [t.palette, t.headlineFont, t.uiFont, t.accent, t.density]);

  return (
    <React.Fragment>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <Header/>
      <ArBreadcrumbs/>
      <main id="main">
        <ArticlesHero/>
        <ArFilters
          cat={cat} setCat={setCat}
          status={status} setStatus={setStatus}
          sort={sort} setSort={setSort}
          view={view} setView={setView}
          total={132}
        />
        <ArticlesGrid cat={cat} status={status} view={view}/>
        <SubstackStrip/>
        <Pagination page={page} setPage={setPage} total={12}/>
      </main>
      <LoginGate
        variant="overlay"
        show={gateVisible && !gateDismissed}
        eyebrow="Sigue leyendo"
        title="Crea una cuenta gratis para guardar artículos, seguir temas y recibir solo lo que te interesa."
        primaryLabel="Crear cuenta gratis"
        secondaryLabel="Ya tengo cuenta"
        onDismiss={() => setGateDismissed(true)}
      />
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
        <TweakSection title="Vista por defecto">
          <TweakRadio
            value={t.defaultView}
            onChange={v => t.setTweak("defaultView", v)}
            options={[
              {value:"grid", label:"Fotos"},
              {value:"list", label:"Listado"},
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
