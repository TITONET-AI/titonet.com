// ===== Article — vista de artículo individual =====
// Reutiliza Header, Footer, Newsletter, CookieBanner, useScrolledHeader.

// --- ArThumb local (placeholder fotográfico editorial) ---
function ArThumb({ kind }) {
  const PH = {
    arquitectura: { bg:"linear-gradient(160deg, #DCD9D2 0%, #B7B3A8 45%, #6E6A60 100%)", label:"Arquitectura · Estructura", grid:"rgba(11,29,58,.08)", caption:"espiral · escalera · luz cenital" },
    montana:      { bg:"linear-gradient(180deg, #BFC8D4 0%, #6E89AE 45%, #1F3556 100%)", label:"Paisaje · Horizonte",      grid:"rgba(11,29,58,.08)", caption:"niebla · capas · escala" },
    cuadricula:   { bg:"linear-gradient(160deg, #C8D2DE 0%, #8FA0B8 55%, #4C6182 100%)", label:"Geometría · Repetición",   grid:"rgba(11,29,58,.1)",  caption:"azulejo · módulo · rejilla" },
    escritorio:   { bg:"linear-gradient(135deg, #E8E1D2 0%, #BBB09C 55%, #6A5D45 100%)", label:"Mesa de trabajo · Datos",  grid:"rgba(11,29,58,.08)", caption:"gráfico · lápiz · gafas" },
    esfera:       { bg:"radial-gradient(60% 60% at 50% 45%, #DCE3EE 0%, #9AAEC9 45%, #1F3556 100%)", label:"Objeto · Esfera", grid:"rgba(11,29,58,.1)",  caption:"objeto · sombra · estudio" },
    columnas:     { bg:"linear-gradient(160deg, #D2D6DE 0%, #8B95A8 50%, #2A3650 100%)", label:"Columnata · Perspectiva",  grid:"rgba(11,29,58,.08)", caption:"fuga · ritmo · luz lateral" },
    ondas:        { bg:"radial-gradient(80% 70% at 50% 60%, #DCE3EE 0%, #6E89AE 50%, #1F3556 100%)", label:"Onda · Centro",  grid:"rgba(11,29,58,.1)",  caption:"concéntrico · expansión · agua" },
  };
  const p = PH[kind] || PH.montana;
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

// --- Icons locales (no duplicamos en icons.jsx) ---
const I2 = {
  link: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/>
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>
    </svg>
  ),
  bookmark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4h12v17l-6-4-6 4V4z"/>
    </svg>
  ),
  quote: (
    <svg viewBox="0 0 32 24" fill="currentColor" aria-hidden="true">
      <path d="M0 14V8c0-4.4 3.1-8 9-8v3.6C5.6 4.2 4.4 6 4.4 8H8v6H0zm15 0V8c0-4.4 3.1-8 9-8v3.6C20.6 4.2 19.4 6 19.4 8H23v6h-8z"/>
    </svg>
  ),
};

// --- Breadcrumbs ---
function ArtBreadcrumbs({ title }) {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <a href="Academic.html">Académico</a>
      <span className="sep">›</span>
      <a href="Articles.html">Artículos</a>
      <span className="sep">›</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}

// --- Hero photo del artículo (reusa el sistema de placeholders editoriales) ---
function ArtHeroPhoto({ kind = "montana" }) {
  return (
    <figure className="art-hero">
      <div className="art-hero-frame">
        <ArThumb kind={kind}/>
      </div>
      <figcaption className="art-hero-caption">
        <span className="art-hero-caption-tag">Paisaje · Horizonte</span>
        <span className="art-hero-caption-text">Fotografía editorial · niebla, capas, escala — sobre la diferencia entre <em>tener</em> y <em>usar</em>.</span>
      </figcaption>
    </figure>
  );
}

// --- Author micro-row ---
function AuthorAvatar({ size = 36 }) {
  return (
    <span className="art-avatar" style={{width:size, height:size}} aria-hidden="true">
      <span className="art-avatar-inner">
        <span className="art-avatar-bg"/>
        <span className="art-avatar-mono">F</span>
      </span>
    </span>
  );
}

function ShareBar({ compact }) {
  const copy = () => {
    if (navigator?.clipboard) navigator.clipboard.writeText(window.location.href);
  };
  return (
    <div className={`art-share ${compact ? "is-compact" : ""}`} role="group" aria-label="Compartir artículo">
      {compact ? <span className="art-share-label">Compartir artículo</span> : null}
      <a href="#" className="art-share-btn" aria-label="Compartir en X">{I.x}</a>
      <a href="#" className="art-share-btn" aria-label="Compartir en LinkedIn">{I.linkedin}</a>
      <button type="button" className="art-share-btn" aria-label="Copiar enlace" onClick={copy}>{I2.link}</button>
    </div>
  );
}

// --- Header del artículo (eyebrow, title, lede, author row) ---
function ArtMastHead({ meta }) {
  return (
    <header className="art-mast">
      <span className="ar-cat art-cat">{meta.cat}</span>
      <h1 className="art-title">{meta.title}</h1>
      <p className="art-lede">{meta.lede}</p>

      <div className="art-byline">
        <div className="art-byline-left">
          <span className="art-byline-sub">
            <span className="art-byline-date">{meta.date}</span>
            <span className="art-dot">·</span>
            <span className="art-byline-read">{meta.read} de lectura</span>
            <span className="art-dot">·</span>
            <span className="art-byline-status">Abierto</span>
          </span>
        </div>
        <div className="art-byline-actions">
          <button type="button" className="art-save">
            <span className="art-save-ic">{I2.bookmark}</span>
            Guardar artículo
          </button>
          <ShareBar/>
        </div>
      </div>
    </header>
  );
}

// --- Body del artículo (markup editorial) ---
function ArtBody() {
  return (
    <div className="art-body">
      <p className="art-lead-p">
        Las organizaciones invierten millones en recopilar datos. Dashboards por todas
        partes, KPIs para cada equipo, reuniones para revisar métricas. Y, sin embargo,
        muy poco cambia. ¿Por qué?
      </p>
      <p>
        Porque tener datos <em>no</em> es lo mismo que tomar mejores decisiones. Lo
        primero es un inventario; lo segundo, un hábito.
      </p>

      <h2 className="art-h2">Datos no son decisiones</h2>
      <p>
        Los datos describen lo que pasó. Las decisiones cambian lo que pasará.
        Entre una cosa y la otra hay un trabajo que casi nadie hace: interpretar,
        priorizar, elegir y, sobre todo, <em>aceptar</em> el coste de dejar fuera el
        resto de opciones.
      </p>

      <figure className="art-pull">
        <span className="art-pull-mark" aria-hidden="true">{I2.quote}</span>
        <blockquote className="art-pull-quote">
          La mayoría de las organizaciones tienen acceso a más datos que nunca,
          pero toman decisiones con los mismos sesgos de siempre.
        </blockquote>
        <span className="art-pull-rule" aria-hidden="true"/>
      </figure>

      <p>
        El problema no son los datos. Es el sistema que los rodea: comités donde
        nadie decide, métricas heredadas que ya no miden lo que importa, herramientas
        que compiten por ser la fuente de verdad.
      </p>

      <h2 className="art-h2">Tres preguntas que cambian el enfoque</h2>
      <p>Antes de pedir más datos, deberíamos hacernos mejores preguntas:</p>

      <ol className="art-steps">
        <li>
          <span className="art-step-num">01</span>
          <div className="art-step-body">
            <h3 className="art-step-title">¿Qué decisión concreta queremos mejorar?</h3>
            <p>Si no puedes escribir la decisión en una frase, no necesitas más datos: necesitas claridad.</p>
          </div>
        </li>
        <li>
          <span className="art-step-num">02</span>
          <div className="art-step-body">
            <h3 className="art-step-title">¿Qué información necesitamos para decidir mejor?</h3>
            <p>No todo lo que medimos importa. Lo importante es lo que cambia la decisión.</p>
          </div>
        </li>
        <li>
          <span className="art-step-num">03</span>
          <div className="art-step-body">
            <h3 className="art-step-title">¿Qué vamos a hacer con lo que aprendamos?</h3>
            <p>Si la respuesta es “nada”, entonces no estás gestionando: estás acumulando.</p>
          </div>
        </li>
      </ol>

      <h2 className="art-h2">Del dato a la acción</h2>
      <p>
        El valor real aparece cuando hay un ciclo: <em>medir → aprender → decidir →
        actuar → revisar</em>. Sin acción, los datos son sólo ruido elegante.
      </p>
      <p>
        La próxima vez que alguien pida más datos, la pregunta no debería ser
        “¿tenemos acceso?”, sino “¿para qué vamos a usarlos?”. Cambiar esa pregunta
        es, probablemente, el cambio cultural más barato y más alto-retorno que
        puede hacer hoy un equipo directivo.
      </p>

      {/* Foot row: share + save */}
      <div className="art-foot">
        <ShareBar compact/>
        <button type="button" className="art-save">
          <span className="art-save-ic">{I2.bookmark}</span>
          Guardar artículo
        </button>
      </div>
    </div>
  );
}

// --- Sidebar: CTA VIP (newsletter), Sobre el autor, Más sobre este tema, Topics ---
function SideVipCta() {
  return (
    <aside className="art-side-card art-side-vip">
      <span className="art-side-vip-mark" aria-hidden="true">
        <span className="art-side-vip-ic">{I.network}</span>
      </span>
      <span className="art-side-eyebrow">Conéctate con Titonet</span>
      <h3 className="art-side-vip-title">Sigue leyendo, sin ruido.</h3>
      <p className="art-side-vip-lede">
        Suscríbete a la newsletter para recibir análisis, ideas y frameworks como
        este, en abierto, cada semana.
      </p>
      <a href="#sub" className="btn-navy art-side-vip-btn">
        Apúntate gratis {I.arrow}
      </a>
      <p className="art-side-vip-note">
        ¿Quieres acceso completo como cómplice? <a href="#comunidad" className="art-side-vip-link">Suscríbete por 99 € / año</a>.
      </p>
    </aside>
  );
}

function SideAuthor() {
  return (
    <aside className="art-side-card art-side-author">
      <span className="art-side-eyebrow">Sobre el autor</span>
      <div className="art-side-author-row">
        <AuthorAvatar size={56}/>
        <div className="art-side-author-meta">
          <h4 className="art-side-author-name">Fernando de la Rosa</h4>
          <span className="art-side-author-handle">@titonet</span>
        </div>
      </div>
      <p className="art-side-author-bio">
        Profesor, consultor y emprendedor. Trabajo en la intersección entre
        estrategia, datos e IA aplicada para ayudar a equipos a tomar mejores
        decisiones.
      </p>
      <a href="#sobre" className="arrow-link art-side-author-link">Más sobre mí {I.arrow}</a>
    </aside>
  );
}

// --- Cursos sobre este tema ---
const RELATED_COURSES = [
  { icon: I.decisions, title:"Toma decisiones con datos", meta:"Online · 6 módulos" },
  { icon: I.bars,      title:"Data Driven: cultura de datos", meta:"Online · 5 módulos" },
];

function SideCourses() {
  return (
    <aside className="art-side-card art-side-courses">
      <span className="art-side-eyebrow">Cursos sobre este tema <span className="art-side-count">(2)</span></span>
      <ul className="art-side-list">
        {RELATED_COURSES.map((c, i) => (
          <li key={i}>
            <a href="Cursos.html" className="art-side-item art-side-course">
              <span className="art-side-course-ic">{c.icon}</span>
              <div className="art-side-item-body">
                <span className="art-side-item-cat">Curso</span>
                <span className="art-side-item-title">{c.title}</span>
                <span className="art-side-item-date">{c.meta}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <a href="Cursos.html" className="arrow-link art-side-foot-link">Ver todos los cursos {I.arrow}</a>
    </aside>
  );
}

// --- Libros sobre este tema ---
const RELATED_BOOKS = [
  { cover:"brand/book-decisiones.jpg", title:"Decisiones x Datos", subtitle:"Cómo usar los datos para tomar buenas decisiones", year:"2024" },
];

function SideBooks() {
  return (
    <aside className="art-side-card art-side-books">
      <span className="art-side-eyebrow">Libros sobre este tema <span className="art-side-count">(1)</span></span>
      <ul className="art-side-list">
        {RELATED_BOOKS.map((b, i) => (
          <li key={i}>
            <a href="Book.html" className="art-side-item art-side-book">
              <span className="art-side-book-cover">
                <img src={b.cover} alt={`Portada: ${b.title}`} loading="lazy"/>
              </span>
              <div className="art-side-item-body">
                <span className="art-side-item-cat">Libro · {b.year}</span>
                <span className="art-side-item-title">{b.title}</span>
                <span className="art-side-book-sub">{b.subtitle}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <a href="Books.html" className="arrow-link art-side-foot-link">Ver todos los libros {I.arrow}</a>
    </aside>
  );
}

const RELATED_THEME = [
  { kind:"cuadricula", cat:"DATA",       title:"Datos sin contexto son ruido: cómo darles significado", date:"25/03/26" },
  { kind:"arquitectura", cat:"DIGITAL",  title:"Menos dashboards, más claridad",                         date:"18/03/26" },
  { kind:"esfera",     cat:"IA",         title:"El verdadero impacto de la IA no es la tecnología, es el trabajo", date:"30/04/26" },
];

function SideMoreOnTopic() {
  return (
    <aside className="art-side-card art-side-more">
      <span className="art-side-eyebrow">Artículos sobre este tema <span className="art-side-count">(3)</span></span>
      <ul className="art-side-list">
        {RELATED_THEME.map((a, i) => (
          <li key={i}>
            <a href="#" className="art-side-item">
              <div className="art-side-item-thumb">
                <ArThumb kind={a.kind}/>
              </div>
              <div className="art-side-item-body">
                <span className="art-side-item-cat">{a.cat}</span>
                <span className="art-side-item-title">{a.title}</span>
                <span className="art-side-item-date">{a.date}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function SideTopics() {
  const topics = ["Todos", "IA", "Data", "Estrategia", "Formación", "Business"];
  return (
    <aside className="art-side-topics">
      <span className="art-side-eyebrow">Explora por temas</span>
      <div className="art-side-topics-row">
        {topics.map((t,i) => (
          <a key={i} href="#" className={`art-topic-chip ${i===0?"is-on":""}`}>{t}</a>
        ))}
      </div>
    </aside>
  );
}

// --- Comments ---
const COMMENTS = [
  {
    id: 1,
    name: "Marta Sanz",
    role: "Head of Analytics · Retail",
    initial: "M",
    date: "hace 2 días",
    body: "Brutal lo del «inventario vs hábito». En mi equipo pasamos meses montando un dashboard que nadie miraba; el cambio vino cuando dejamos de medir todo y nos centramos en dos decisiones recurrentes.",
    likes: 12,
    replies: [
      {
        id: 11,
        name: "Fernando de la Rosa",
        role: "Autor",
        initial: "F",
        author: true,
        date: "hace 1 día",
        body: "Exacto, Marta — el filtro «¿esta métrica va a cambiar una decisión esta semana?» es el más barato y el más útil. Si la respuesta es no, fuera del dashboard.",
        likes: 7,
      },
    ],
  },
  {
    id: 2,
    name: "Iván Pérez",
    role: "Producto · SaaS B2B",
    initial: "I",
    date: "hace 4 días",
    body: "La tercera pregunta («¿qué vamos a hacer con lo que aprendamos?») debería estar pintada en cada sala de reuniones. Nos ahorraríamos la mitad de los comités.",
    likes: 5,
    replies: [],
  },
  {
    id: 3,
    name: "Lucía Hernández",
    role: "Consultora · Estrategia",
    initial: "L",
    date: "hace 6 días",
    body: "¿Algún framework concreto para auditar los dashboards heredados? Tengo un cliente con 47 paneles activos y sé que la mitad están muertos pero nadie se atreve a apagarlos.",
    likes: 3,
    replies: [],
  },
];

function CommentAvatar({ initial, author }) {
  return (
    <span className={`art-comment-avatar ${author ? "is-author" : ""}`} aria-hidden="true">
      <span className="art-comment-avatar-bg"/>
      <span className="art-comment-avatar-mono">{initial}</span>
    </span>
  );
}

function CommentNode({ c, isReply }) {
  return (
    <li className={`art-comment ${isReply ? "is-reply" : ""} ${c.author ? "is-author" : ""}`}>
      <CommentAvatar initial={c.initial} author={c.author}/>
      <div className="art-comment-body">
        <div className="art-comment-head">
          <span className="art-comment-name">
            {c.name}
            {c.author ? <span className="art-comment-tag">Autor</span> : null}
          </span>
          {c.role ? <span className="art-comment-role">{c.role}</span> : null}
          <span className="art-comment-date">{c.date}</span>
        </div>
        <p className="art-comment-text">{c.body}</p>
        <div className="art-comment-actions">
          <button type="button" className="art-comment-action">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11V20H4V11h3zm3 9h7.4a2 2 0 0 0 2-1.7l1-6.3a2 2 0 0 0-2-2.3H14V5a3 3 0 0 0-5.2-2L10 7.5V20z"/></svg>
            <span>{c.likes}</span>
          </button>
          <button type="button" className="art-comment-action">Responder</button>
          <button type="button" className="art-comment-action art-comment-action-muted">Reportar</button>
        </div>
        {c.replies && c.replies.length > 0 ? (
          <ul className="art-comment-replies">
            {c.replies.map(r => <CommentNode key={r.id} c={r} isReply/>)}
          </ul>
        ) : null}
      </div>
    </li>
  );
}

function CommentsSection() {
  const total = COMMENTS.reduce((n, c) => n + 1 + (c.replies?.length || 0), 0);
  const [sort, setSort] = React.useState("recent");
  return (
    <section className="art-comments" aria-labelledby="art-comments-title">
      <header className="art-comments-head">
        <div className="art-comments-head-left">
          <h2 id="art-comments-title" className="art-comments-title">
            Comentarios <span className="art-comments-count">({total})</span>
          </h2>
          <p className="art-comments-sub">
            La conversación abierta. Critica el argumento, no a la persona — los
            comentarios se moderan a posteriori.
          </p>
        </div>
        <div className="art-comments-sort">
          <label htmlFor="art-comments-sort-sel" className="art-comments-sort-label">Ordenar</label>
          <div className="ar-select">
            <select id="art-comments-sort-sel" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="recent">Recientes</option>
              <option value="top">Más valorados</option>
              <option value="old">Antiguos</option>
            </select>
            <span className="ar-select-caret" aria-hidden="true">▾</span>
          </div>
        </div>
      </header>

      {/* Composer */}
      <form className="art-comments-composer" onSubmit={e => e.preventDefault()}>
        <CommentAvatar initial="Tú"/>
        <div className="art-comments-composer-body">
          <label htmlFor="art-comment-textarea" className="sr-only">Escribe un comentario</label>
          <textarea
            id="art-comment-textarea"
            className="art-comments-textarea"
            placeholder="Comparte tu experiencia o pregunta sobre el artículo…"
            rows={3}
          />
          <div className="art-comments-composer-foot">
            <span className="art-comments-rules">
              <strong>Antes de publicar:</strong> evita ataques, mantén el foco en el argumento, cita si referencias datos.
            </span>
            <div className="art-comments-composer-actions">
              <button type="button" className="art-comments-link">Vista previa</button>
              <button type="submit" className="btn-navy">Publicar comentario {I.arrow}</button>
            </div>
          </div>
        </div>
      </form>

      {/* Thread */}
      <ul className="art-comments-list">
        {COMMENTS.map(c => <CommentNode key={c.id} c={c}/>)}
      </ul>

      <div className="art-comments-foot">
        <a href="#" className="arrow-link">Cargar más comentarios {I.arrow}</a>
      </div>
    </section>
  );
}

// --- Reading progress bar (sutil, en navy) ---
function useReadingProgress() {
  React.useEffect(() => {
    const bar = document.querySelector(".art-progress i");
    if (!bar) return;
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      const p = total > 0 ? Math.min(1, h.scrollTop / total) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

function ReadingProgress() {
  useReadingProgress();
  return <div className="art-progress" aria-hidden="true"><i/></div>;
}

// ===== App =====
const ART_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "arena",
  "headlineFont": "Merriweather",
  "uiFont": "Inter",
  "accent": "#FFC72C",
  "measure": "comfortable",
  "heroKind": "montana"
}/*EDITMODE-END*/;

const ART_PALETTES = {
  arena:   { bg:"#F2EDE6", bgSoft:"#EAE3D6", paper:"#FAFAF8", rule:"#DCD5C5", rule2:"#E5E7EB" },
  blanco:  { bg:"#FAFAF8", bgSoft:"#F2EDE6", paper:"#FFFFFF", rule:"#E5E7EB", rule2:"#D6E4F2" },
  azul:    { bg:"#D6E4F2", bgSoft:"#C8DAEC", paper:"#FAFAF8", rule:"#B7CCE4", rule2:"#D6E4F2" },
  gris:    { bg:"#E5E7EB", bgSoft:"#DADCE2", paper:"#FAFAF8", rule:"#C7CAD1", rule2:"#D6E4F2" },
};

function App() {
  const t = useTweaks(ART_TWEAK_DEFAULTS);
  useScrolledHeader();

  React.useEffect(() => {
    const root = document.documentElement;
    const p = ART_PALETTES[t.palette] || ART_PALETTES.arena;
    root.style.setProperty("--bg", p.bg);
    root.style.setProperty("--bg-soft", p.bgSoft);
    root.style.setProperty("--paper", p.paper);
    root.style.setProperty("--rule", p.rule);
    root.style.setProperty("--rule-2", p.rule2);
    root.style.setProperty("--serif", `"${t.headlineFont}", Georgia, serif`);
    root.style.setProperty("--sans", `"${t.uiFont}", "Helvetica Neue", Arial, sans-serif`);
    root.style.setProperty("--amber-2", t.accent);
    root.setAttribute("data-measure", t.measure || "comfortable");
  }, [t.palette, t.headlineFont, t.uiFont, t.accent, t.measure]);

  const meta = {
    cat: "DATA",
    title: "¿Para qué quieres los datos si no les haces caso?",
    lede: "Tener datos no transforma nada por sí solo. El valor aparece cuando cambian cómo se decide y cómo se actúa.",
    author: "Fernando de la Rosa",
    date: "7 may 2026",
    read: "6 min",
  };

  return (
    <React.Fragment>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <ReadingProgress/>
      <Header/>
      <ArtBreadcrumbs title={meta.title}/>

      <main id="main" className="art-page">
        <div className="container art-layout">
          <article className="art-main">
            <ArtMastHead meta={meta}/>
            <ArtHeroPhoto kind={t.heroKind}/>
            <ArtBody/>
            <CommentsSection/>
          </article>

          <div className="art-aside">
            <SideMoreOnTopic/>
            <SideCourses/>
            <SideBooks/>
          </div>
        </div>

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
        <TweakSection title="Ancho de medida">
          <TweakRadio
            value={t.measure}
            onChange={v => t.setTweak("measure", v)}
            options={[
              {value:"compact",      label:"Compacta"},
              {value:"comfortable",  label:"Cómoda"},
              {value:"wide",         label:"Amplia"},
            ]}
          />
        </TweakSection>
        <TweakSection title="Imagen del hero">
          <TweakSelect
            value={t.heroKind}
            onChange={v => t.setTweak("heroKind", v)}
            options={["montana","arquitectura","cuadricula","escritorio","esfera","columnas","ondas"]}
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
