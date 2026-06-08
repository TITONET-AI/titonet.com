// ===== Home logeado — usuario autenticado =====
// Reutiliza Footer, CookieBanner, useScrolledHeader de components.jsx.
// Implementa: Header con avatar + notif, toolbar de intereses,
// saludo, artículos recomendados, cursos recomendados, libros recomendados.

// --- Iconos auxiliares (locales a esta página) ---
const Ic = {
  bell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/>
      <path d="M10 19a2 2 0 0 0 4 0"/>
    </svg>
  ),
  bookmark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4h12v17l-6-4-6 4V4z"/>
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.5-7-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 21 10c0 5.5-9 10-9 10z"/>
    </svg>
  ),
  history: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 3-6.7"/>
      <path d="M3 4v4h4"/>
      <path d="M12 7v5l3 2"/>
    </svg>
  ),
  sliders: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h10M18 6h2"/>
      <path d="M4 12h4M12 12h8"/>
      <path d="M4 18h12M20 18h0"/>
      <circle cx="16" cy="6" r="2"/>
      <circle cx="10" cy="12" r="2"/>
      <circle cx="18" cy="18" r="2"/>
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <circle cx="12" cy="12" r="5"/>
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/>
      <path d="M10 8l-4 4 4 4M6 12h11"/>
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="3.5"/>
      <path d="M4.5 20c1.5-3.5 4.4-5 7.5-5s6 1.5 7.5 5"/>
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M6 18L18 6"/>
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="9" rx="1"/>
      <path d="M8 11V8a4 4 0 0 1 8 0v3"/>
    </svg>
  ),
};

// --- Header logeado: misma estructura de menú que Header de components.jsx
//     (dropdowns "Contenido" / "Perfil ABC" + "Temas" + "Sobre mí"),
//     pero con acciones de usuario logueado en lugar de login/alta. ---
function HeaderLogged({ user }) {
  const [open, setOpen] = React.useState(false);
  const [navOpen, setNavOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuRef = React.useRef(null);
  const page = useCurrentPage();

  React.useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuOpen]);

  React.useEffect(() => {
    if (navOpen) document.body.classList.add("nav-locked");
    else document.body.classList.remove("nav-locked");
    return () => document.body.classList.remove("nav-locked");
  }, [navOpen]);

  // --- Misma estructura que el header público (components.jsx) ---
  const CONTENIDO = [
    { href: "Articles.html",     label: "Artículos",    desc: "Lecturas en profundidad",
      match: ["Articles.html","Article.html"] },
    { href: "Academic.html#cursos", label: "Cursos",    desc: "Formación online y on-site",
      match: [] },
    { href: "Books.html",        label: "Libros",       desc: "Publicaciones propias",
      match: ["Books.html","Book.html"] },
    { href: "Conferencias.html", label: "Conferencias", desc: "Keynotes y eventos",
      match: ["Conferencias.html","Conference.html"] },
    { href: "Entrevistas.html",  label: "Entrevistas",  desc: "Apariciones en medios",
      match: ["Entrevistas.html"] },
  ];
  const PERFIL = [
    { href: "PerfilABC.html", label: "Descripción", desc: "Qué es el Perfil ABC",
      match: ["PerfilABC.html"] },
    { href: "Academic.html",   label: "Académico",   match: ["Academic.html"] },
    { href: "Business.html",   label: "Business",    match: ["Business.html"] },
    { href: "Consulting.html", label: "Consultoría", match: ["Consulting.html"] },
  ];
  const SOBRE = [{ href: "SobreMi.html", label: "Sobre Fernando", match: ["SobreMi.html"] }];

  const isPage = (matches=[]) => matches.includes(page);
  const isContenidoActive = CONTENIDO.some(i => isPage(i.match));
  const isPerfilActive    = PERFIL.some(i => isPage(i.match)) || isPage(["PerfilABC.html"]);
  const isSobreActive     = SOBRE.some(i => isPage(i.match));
  const closeNav = () => setNavOpen(false);

  const initial = (user?.name || "T").trim().charAt(0).toUpperCase();

  return (
    <header className="site-header is-logged">
      <div className="container inner">
        <Brand/>
        <button
          className={`nav-toggle ${navOpen ? "is-open" : ""}`}
          aria-label={navOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={navOpen}
          onClick={() => setNavOpen(o => !o)}
        >
          <span/><span/><span/>
        </button>
        <nav className={`nav ${navOpen ? "is-open" : ""}`}>
          <NavDropdown
            label="Contenido"
            items={CONTENIDO}
            isActive={isContenidoActive}
            onItemClick={closeNav}
          />
          <NavDropdown
            label="Perfil ABC"
            items={PERFIL}
            isActive={isPerfilActive}
            onItemClick={closeNav}
          />
          <a
            href="Temas.html"
            className={isPage(["Temas.html"]) ? "is-active" : ""}
            aria-current={isPage(["Temas.html"]) ? "page" : undefined}
            onClick={closeNav}
          >
            Temas
          </a>
          <a
            href="SobreMi.html"
            className={isSobreActive ? "is-active" : ""}
            aria-current={isSobreActive ? "page" : undefined}
            onClick={closeNav}
          >
            Sobre mí
          </a>

          <div className="hd-user-actions">
            <button
              className="hd-icon-btn"
              aria-label={open ? "Cerrar búsqueda" : "Abrir búsqueda"}
              onClick={() => setOpen(o => !o)}
            >
              {I.search}
            </button>
            <button className="hd-icon-btn" aria-label="Notificaciones">
              {Ic.bell}
              <span className="hd-dot" aria-hidden="true"/>
            </button>

            <div className="hd-user-wrap" ref={menuRef}>
              <button
                className="hd-user"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => setMenuOpen(o => !o)}
              >
                <span className="hd-avatar" aria-hidden="true">{initial}</span>
                <span className="hd-user-name">Hola, {user.name}</span>
                <span className="hd-user-caret" aria-hidden="true"/>
              </button>
              {menuOpen ? (
                <div className="hd-user-menu" role="menu">
                  <div className="hd-user-menu-head">
                    <p className="hd-user-menu-name">{user.name} {user.lastName}</p>
                    <p className="hd-user-menu-mail">{user.email}</p>
                  </div>
                  <a href="#perfil" role="menuitem">{Ic.user} Mi perfil</a>
                  <a href="#guardados" role="menuitem">{Ic.bookmark} Artículos guardados</a>
                  <a href="#preferencias" role="menuitem">{Ic.sliders} Preferencias</a>
                  <a href="PerfilABC.html#vip" role="menuitem">
                    {I.lock} Suscripción VIP
                    <span className="pill-vip">VIP</span>
                  </a>
                  <div className="sep"/>
                  <button role="menuitem" onClick={() => {
                    try { localStorage.removeItem("titonet-auth"); } catch (e) {}
                    window.location.href = "index.html";
                  }}>{Ic.logout} Cerrar sesión</button>
                </div>
              ) : null}
            </div>
          </div>
        </nav>
      </div>
      <div className={`nav-backdrop ${navOpen ? "is-open" : ""}`} onClick={() => setNavOpen(false)} aria-hidden="true"/>
      <div className={`search-bar ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="container search-inner">
          {I.search}
          <input type="search" placeholder="Buscar artículos, cursos, libros…" aria-label="Búsqueda" autoFocus={open}/>
          <kbd>esc</kbd>
        </div>
      </div>
    </header>
  );
}

// --- Toolbar de intereses (tabs + gestionar preferencias) ---
function InterestsToolbar({ tab, setTab }) {
  const TABS = [
    { id: "intereses",  label: "Mis intereses", count: 4,  icon: Ic.target },
    { id: "gustados",   label: "Mis gustados",  count: 24, icon: Ic.heart },
    { id: "guardados",  label: "Guardados",     count: 12, icon: Ic.bookmark },
    { id: "historial",  label: "Historial",     count: null, icon: Ic.history },
  ];
  return (
    <div className="hl-toolbar-wrap">
      <div className="container hl-toolbar">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`hl-tab ${tab === t.id ? "is-on" : ""}`}
            onClick={() => setTab(t.id)}
            aria-selected={tab === t.id}
            role="tab"
          >
            {t.icon}
            <span>{t.label}</span>
            {t.count !== null ? <span className="hl-tab-count">{t.count}</span> : null}
          </button>
        ))}
        <div className="hl-toolbar-right">
          <button className="hl-prefs-btn">
            {Ic.sliders}
            <span>Gestionar preferencias</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Saludo + intereses activos ---
function WelcomeStrip({ user }) {
  const INTERESTS = ["IA", "Datos", "Estrategia digital", "Aprendizaje"];
  return (
    <section className="hl-welcome">
      <div className="container hl-welcome-inner">
        <div>
          <span className="hl-welcome-eyebrow">
            <span className="dot"/>
            Tu inicio · martes, 24 de mayo
          </span>
          <h1>
            Hola, {user.name}. Esto es <em>para ti</em>.
          </h1>
          <p className="hl-welcome-lede">
            Una selección semanal de artículos, cursos y libros basada en tus intereses
            y lo que has leído últimamente. Cuanto más interactúas, mejor afinamos.
          </p>
        </div>
        <div className="hl-interests">
          <span className="hl-interests-label">Tus temas</span>
          <div className="hl-interests-row">
            {INTERESTS.map(i => (
              <span key={i} className="hl-chip is-on">
                {i}
                <svg className="hl-chip-x" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M3 3l6 6M3 9l6-6"/>
                </svg>
              </span>
            ))}
            <span className="hl-chip hl-chip-add">Añadir tema</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Editorial thumb (reutilizamos el patrón de articles.jsx) ---
function HlThumb({ kind, img }) {
  // Imagen real del post (campo `imagen` del JSON). Si está vacío → gris neutro.
  if (img !== undefined) {
    return (
      <div className="hl-article-thumb" style={{background: "#E5E5E5"}}>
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
        <div className="hl-article-frame">
          <span className="fc tl"/><span className="fc tr"/><span className="fc bl"/><span className="fc br"/>
        </div>
      </div>
    );
  }
  const PH = {
    arquitectura: { bg:"linear-gradient(160deg, #DCD9D2 0%, #B7B3A8 45%, #6E6A60 100%)", label:"Arquitectura · Estructura", grid:"rgba(11,29,58,.08)" },
    montana:      { bg:"linear-gradient(180deg, #BFC8D4 0%, #6E89AE 45%, #1F3556 100%)", label:"Paisaje · Horizonte", grid:"rgba(11,29,58,.08)" },
    cuadricula:   { bg:"linear-gradient(160deg, #C8D2DE 0%, #8FA0B8 55%, #4C6182 100%)", label:"Geometría · Rejilla", grid:"rgba(11,29,58,.1)" },
    escritorio:   { bg:"linear-gradient(135deg, #E8E1D2 0%, #BBB09C 55%, #6A5D45 100%)", label:"Mesa · Datos", grid:"rgba(11,29,58,.08)" },
    esfera:       { bg:"radial-gradient(60% 60% at 50% 45%, #DCE3EE 0%, #9AAEC9 45%, #1F3556 100%)", label:"Objeto · Esfera", grid:"rgba(11,29,58,.1)" },
    columnas:     { bg:"linear-gradient(160deg, #D2D6DE 0%, #8B95A8 50%, #2A3650 100%)", label:"Columnata · Ritmo", grid:"rgba(11,29,58,.08)" },
    ondas:        { bg:"radial-gradient(80% 70% at 50% 60%, #DCE3EE 0%, #6E89AE 50%, #1F3556 100%)", label:"Onda · Expansión", grid:"rgba(11,29,58,.1)" },
    bosque:       { bg:"linear-gradient(160deg, #C8D5C2 0%, #8AA388 45%, #2B3F2A 100%)", label:"Bosque · Profundidad", grid:"rgba(11,29,58,.08)" },
    arena:        { bg:"linear-gradient(160deg, #E5D6BA 0%, #C9A878 45%, #6B4F2A 100%)", label:"Duna · Curva", grid:"rgba(11,29,58,.08)" },
    luz:          { bg:"radial-gradient(60% 50% at 30% 30%, #F2EDE6 0%, #BBB09C 50%, #3F352A 100%)", label:"Luz · Ventana", grid:"rgba(11,29,58,.08)" },
    metal:        { bg:"linear-gradient(160deg, #C7CAD1 0%, #6F7280 50%, #1F2330 100%)", label:"Metal · Reflejo", grid:"rgba(255,255,255,.08)" },
    agua:         { bg:"linear-gradient(180deg, #C8DAEC 0%, #6E89AE 50%, #142D55 100%)", label:"Agua · Calma", grid:"rgba(11,29,58,.08)" },
  };
  const p = PH[kind] || PH.arquitectura;
  return (
    <div className="hl-article-thumb" style={{background: p.bg}}>
      <svg className="grid-overlay" viewBox="0 0 100 60" preserveAspectRatio="none">
        {Array.from({length:9}).map((_,i)=>(
          <line key={`v${i}`} x1={(i+1)*10} y1="0" x2={(i+1)*10} y2="60" stroke={p.grid} strokeWidth="0.15"/>
        ))}
        {Array.from({length:5}).map((_,i)=>(
          <line key={`h${i}`} x1="0" y1={(i+1)*10} x2="100" y2={(i+1)*10} stroke={p.grid} strokeWidth="0.15"/>
        ))}
      </svg>
      <div className="hl-article-frame">
        <span className="fc tl"/><span className="fc tr"/><span className="fc bl"/><span className="fc br"/>
      </div>
      <span className="hl-article-type">{p.label}</span>
    </div>
  );
}

function SaveBtn({ saved, onClick, ariaLabel = "Guardar artículo" }) {
  return (
    <button
      className={`hl-article-save ${saved ? "is-saved" : ""}`}
      aria-label={saved ? "Quitar de guardados" : ariaLabel}
      aria-pressed={saved}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }}
    >
      {Ic.bookmark}
    </button>
  );
}

// Botón "visto": marca la pieza como leída y la retira de la home.
function DoneBtn({ className = "hl-article-done", onClick, label = "Marcar como visto" }) {
  return (
    <button
      className={className}
      aria-label={label}
      title={label}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }}
    >
      {Ic.check}
    </button>
  );
}

// Estado vacío de una sección cuando se ha marcado todo como visto.
function HlEmpty({ word, onRestore }) {
  return (
    <div className="hl-empty">
      <span className="hl-empty-check">{Ic.check}</span>
      <p>No quedan {word} por revisar. Los has marcado todos como vistos.</p>
      <button className="hl-empty-restore" onClick={onRestore}>Restablecer</button>
    </div>
  );
}

// --- Article card (logged) ---
function HlArticleCard({ a, saved, onSave, onDone, leaving }) {
  const href = a.href || "Article.html";
  return (
    <article className={`hl-article ${a.vip ? "is-vip" : ""} ${leaving ? "is-leaving" : ""}`}>
      <a className="hl-article-thumb-link" href={href} aria-label={a.title}>
        <HlThumb kind={a.kind} img={a.img}/>
      </a>
      {a.isNew ? <span className="hl-article-newbadge">Nuevo</span> : null}
      {a.vip ? (
        <span className="hl-article-vip">{Ic.lock} VIP</span>
      ) : null}
      <div className="hl-card-actions">
        <DoneBtn className="hl-article-done" onClick={onDone}/>
        <SaveBtn saved={saved} onClick={onSave}/>
      </div>
      <div className="hl-article-body">
        <div className="hl-article-meta">
          <span className="hl-article-cat">{a.cat}</span>
          <span className="hl-article-dot">·</span>
          <span className="hl-article-date">{a.date}</span>
          <span className="hl-article-dot">·</span>
          <span className="hl-article-read">{a.read}</span>
        </div>
        <h3><a className="hl-article-title-link" href={href}>{a.title}</a></h3>
      </div>
    </article>
  );
}

// --- Datos demo ---
// --- Datos reales: posts de @titonet Pills (Substack) ---
const ART_RECOS = window.TITONET_POSTS.map((p, i) => {
  const meta = [
    { cat:"IA",          date:"Hace 2 días", read:"6 min", isNew:true },
    { cat:"IA",          date:"Hace 3 días", read:"5 min" },
    { cat:"IA",          date:"Hace 5 días", read:"7 min" },
    { cat:"IA",          date:"Hace 1 sem.", read:"6 min", vip:true },
    { cat:"IA",          date:"Hace 1 sem.", read:"5 min" },
    { cat:"IA",          date:"Hace 2 sem.", read:"4 min" },
    { cat:"IA",          date:"Hace 2 sem.", read:"6 min", vip:true },
    { cat:"IA",          date:"Hace 2 sem.", read:"7 min" },
    { cat:"Datos",       date:"Hace 3 sem.", read:"6 min", vip:true },
    { cat:"IA",          date:"Hace 3 sem.", read:"5 min" },
    { cat:"IA",          date:"Hace 4 sem.", read:"6 min" },
    { cat:"Estrategia digital", date:"Hace 4 sem.", read:"5 min" },
  ][i] || { cat:"IA", date:"Hace 1 mes", read:"6 min" };
  return {
    id: i + 1,
    title: p.titulo,
    img: p.imagen,
    href: p.url,
    ...meta,
  };
});

const COURSE_RECOS = [
  {
    id:"ia-trabajo",
    cat:"IA",
    title:"IA aplicada al trabajo del conocimiento",
    pattern: { bg:"linear-gradient(135deg, #2F5FA7 0%, #0B1D3A 100%)", caption:"Sistema · Foco" },
    progress: 33,
    lessonNow: 4, lessonTotal: 12,
  },
  {
    id:"datos-decisiones",
    cat:"Datos",
    title:"Decisiones x datos: del dashboard al criterio",
    pattern: { bg:"linear-gradient(160deg, #E5D6BA 0%, #6B4F2A 100%)", caption:"Mesa · Métrica" },
    progress: 20,
    lessonNow: 2, lessonTotal: 10,
  },
  {
    id:"estrategia",
    cat:"Estrategia digital",
    title:"Estrategia digital: de proyectos a sistemas",
    pattern: { bg:"linear-gradient(160deg, #1F3556 0%, #0B1D3A 100%)", caption:"Ritmo · Capas" },
    progress: 12,
    lessonNow: 1, lessonTotal: 8,
    isNew:true,
  },
  {
    id:"aprender-rapido",
    cat:"Aprendizaje",
    title:"Aprender más rápido en la era de la IA",
    pattern: { bg:"linear-gradient(160deg, #2A3650 0%, #0B1D3A 100%)", caption:"Cuaderno · Foco" },
    progress: 0,
    lessonNow: 0, lessonTotal: 15,
  },
];

// Los 4 libros publicados (mismos datos que la página de Libros, Books.jsx).
const BOOK_RECOS = [
  { id:"iaxwork",    cover:"brand/book-iaxwork.jpg",    title:"IA x Work",               author:"Fernando de la Rosa", tag:"IA" },
  { id:"poold",      cover:"brand/book-poold.jpg",      title:"Para qué quieres datos…", author:"Fernando de la Rosa", tag:"Datos" },
  { id:"decisiones", cover:"brand/book-decisiones.jpg", title:"Decisiones x Datos",      author:"Fernando de la Rosa", tag:"Datos" },
  { id:"data",       cover:"brand/book-data.jpg",       title:"Data",                    author:"Fernando de la Rosa", tag:"Estrategia digital" },
];

// --- Course pattern ---
function HlCoursePattern({ pattern }) {
  return (
    <div className="hl-course-pattern" style={{background: pattern.bg}}>
      <svg className="grid-overlay" viewBox="0 0 100 60" preserveAspectRatio="none">
        {Array.from({length:9}).map((_,i)=>(
          <line key={`v${i}`} x1={(i+1)*10} y1="0" x2={(i+1)*10} y2="60" stroke="rgba(255,255,255,.06)" strokeWidth="0.15"/>
        ))}
      </svg>
      <span className="hl-article-type" style={{background:"rgba(11,29,58,.85)", color:"var(--insight)"}}>
        {pattern.caption}
      </span>
    </div>
  );
}

// --- Course card ---
function HlCourseCard({ c, saved, onSave, onDone, leaving }) {
  return (
    <article className={`hl-course ${leaving ? "is-leaving" : ""}`}>
      <div className="hl-course-thumb">
        <HlCoursePattern pattern={c.pattern}/>
        {c.progress > 0
          ? <span className="hl-course-progresspill">En progreso · {c.progress}%</span>
          : (c.isNew
              ? <span className="hl-course-newpill">Nuevo</span>
              : <span className="hl-course-newpill">Sin empezar</span>)}
        <div className="hl-card-actions">
          <DoneBtn className="hl-course-done" onClick={onDone}/>
          <button
            className={`hl-course-save ${saved ? "is-saved" : ""}`}
            aria-pressed={saved}
            onClick={onSave}
            aria-label="Guardar curso"
          >{Ic.bookmark}</button>
        </div>
      </div>
      <div className="hl-course-body">
        <span className="hl-course-cat">{c.cat}</span>
        <h3 className="hl-course-title">{c.title}</h3>
        <span className="hl-course-meta">
          <span>Lección {c.lessonNow} de {c.lessonTotal}</span>
        </span>
        <div className="hl-course-progress">
          <div className={`hl-course-bar ${c.progress === 0 ? "is-zero" : ""}`}>
            {c.progress > 0 ? <i style={{width:`${c.progress}%`}}/> : null}
          </div>
          <div className="hl-course-progress-row">
            <span><strong>{c.progress}%</strong> completado</span>
            <a className="hl-course-cta" href="Cursos.html">
              {c.progress > 0 ? "Continuar" : "Empezar"}
              <svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

// --- Book card ---
function HlBookCard({ b, saved, onSave, onDone, leaving }) {
  return (
    <article className={`hl-book ${leaving ? "is-leaving" : ""}`}>
      <div className="hl-book-cover">
        <img src={b.cover} alt={`Portada: ${b.title}`} loading="lazy" decoding="async"/>
      </div>
      <div className="hl-book-body">
        <h3 className="hl-book-title">{b.title}</h3>
        <p className="hl-book-author">{b.author}</p>
        <span className="hl-book-tag">{b.tag}</span>
        <div className="hl-book-foot">
          <a href="Books.html" className="hl-article-cta">
            Ver libro
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
          </a>
          <div className="hl-book-actions">
            <button
              className="hl-book-done"
              onClick={onDone}
              aria-label="Marcar como visto"
              title="Marcar como visto"
            >{Ic.check}</button>
            <button
              className={`hl-book-save ${saved ? "is-saved" : ""}`}
              aria-pressed={saved}
              onClick={onSave}
              aria-label="Guardar libro"
            >{Ic.bookmark}</button>
          </div>
        </div>
      </div>
    </article>
  );
}

// --- VIP teaser (cuando hay artículos VIP en el mix) ---
function HlVipStrip() {
  return (
    <div className="container">
      <div className="hl-vip-strip">
        <span className="hl-vip-mark">VIP</span>
        <p>
          <strong>3 de tus recomendados son exclusivos VIP.</strong> Accede a todo el catálogo, sesiones en directo y frameworks descargables por 99 € / año.
        </p>
        <a href="PerfilABC.html#vip" className="arrow-link light">Acceder a VIP {I.arrow}</a>
      </div>
    </div>
  );
}

// ===== App =====
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "userName": "Toni",
  "userLastName": "García",
  "userEmail": "toni@titonet.com",
  "showVipStrip": true,
  "density": "comfortable"
}/*EDITMODE-END*/;

function App() {
  const t = useTweaks(TWEAK_DEFAULTS);
  useScrolledHeader();

  const auth = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem("titonet-auth") || "null"); }
    catch (e) { return null; }
  }, []);

  const user = {
    name: (auth && auth.name) || t.userName || "Toni",
    lastName: auth ? (auth.lastName || "") : (t.userLastName || ""),
    email: (auth && auth.email) || t.userEmail || "toni@titonet.com",
  };

  const [tab, setTab] = React.useState("intereses");
  const [saved, setSaved] = React.useState({
    1: true, 5: true, 9: true,
    "iaxwork": true, "decisiones": true,
  });
  const toggleSave = (id) => setSaved(s => ({...s, [id]: !s[id]}));

  // "Visto": al marcar, la pieza se retira de la home (con transición de salida).
  const [done, setDone] = React.useState({});
  const [leaving, setLeaving] = React.useState({});
  const markDone = (id) => {
    setLeaving(s => ({ ...s, [id]: true }));
    window.setTimeout(() => {
      setDone(s => ({ ...s, [id]: true }));
      setLeaving(s => { const n = { ...s }; delete n[id]; return n; });
    }, 300);
  };
  const restore = (ids) => setDone(s => {
    const n = { ...s };
    ids.forEach(id => { delete n[id]; });
    return n;
  });

  const articles = ART_RECOS.filter(a => !done[a.id]);
  const courses  = COURSE_RECOS.filter(c => !done[c.id]);
  const books    = BOOK_RECOS.filter(b => !done[b.id]);

  return (
    <React.Fragment>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <HeaderLogged user={user}/>
      <InterestsToolbar tab={tab} setTab={setTab}/>

      <main id="main">
        <WelcomeStrip user={user}/>

        <section className="container hl-section">
          <header className="hl-section-head">
            <div>
              <h2 className="hl-section-title">Artículos recomendados para ti</h2>
              <div className="hl-section-sub">{articles.length} piezas · actualizado hoy</div>
            </div>
            <div className="hl-section-right">
              <a href="Articles.html" className="hl-section-link">
                Ver todos los artículos
                <svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
              </a>
            </div>
          </header>
          {articles.length ? (
            <div className="hl-articles-grid">
              {articles.map(a => (
                <HlArticleCard
                  key={a.id}
                  a={a}
                  saved={!!saved[a.id]}
                  onSave={() => toggleSave(a.id)}
                  onDone={() => markDone(a.id)}
                  leaving={!!leaving[a.id]}
                />
              ))}
            </div>
          ) : (
            <HlEmpty word="artículos" onRestore={() => restore(ART_RECOS.map(a => a.id))}/>
          )}
          {t.showVipStrip && articles.some(a => a.vip) ? <HlVipStrip/> : null}
        </section>

        <section className="container hl-section">
          <header className="hl-section-head">
            <div>
              <h2 className="hl-section-title">Cursos recomendados para ti</h2>
              <div className="hl-section-sub">Sigue donde lo dejaste</div>
            </div>
            <div className="hl-section-right">
              <a href="Cursos.html" className="hl-section-link">
                Ver todos los cursos
                <svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
              </a>
            </div>
          </header>
          {courses.length ? (
            <div className="hl-courses-grid">
              {courses.map(c => (
                <HlCourseCard
                  key={c.id}
                  c={c}
                  saved={!!saved[c.id]}
                  onSave={() => toggleSave(c.id)}
                  onDone={() => markDone(c.id)}
                  leaving={!!leaving[c.id]}
                />
              ))}
            </div>
          ) : (
            <HlEmpty word="cursos" onRestore={() => restore(COURSE_RECOS.map(c => c.id))}/>
          )}
        </section>

        <section className="container hl-section">
          <header className="hl-section-head">
            <div>
              <h2 className="hl-section-title">Libros recomendados para ti</h2>
              <div className="hl-section-sub">Lecturas alineadas con tus temas</div>
            </div>
            <div className="hl-section-right">
              <a href="Books.html" className="hl-section-link">
                Ver todos los libros
                <svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
              </a>
            </div>
          </header>
          {books.length ? (
            <div className="hl-books-grid">
              {books.map(b => (
                <HlBookCard
                  key={b.id}
                  b={b}
                  saved={!!saved[b.id]}
                  onSave={() => toggleSave(b.id)}
                  onDone={() => markDone(b.id)}
                  leaving={!!leaving[b.id]}
                />
              ))}
            </div>
          ) : (
            <HlEmpty word="libros" onRestore={() => restore(BOOK_RECOS.map(b => b.id))}/>
          )}
        </section>
      </main>

      <Footer/>
      <CookieBanner/>

      <TweaksPanel title="Tweaks" defaultPosition={{right:24, bottom:24}}>
        <TweakSection label="Usuario">
          <TweakText
            label="Nombre"
            value={t.userName}
            onChange={v => t.setTweak("userName", v)}
          />
          <TweakText
            label="Apellido"
            value={t.userLastName}
            onChange={v => t.setTweak("userLastName", v)}
          />
          <TweakText
            label="Email"
            value={t.userEmail}
            onChange={v => t.setTweak("userEmail", v)}
          />
        </TweakSection>
        <TweakSection label="Mostrar tira VIP">
          <TweakToggle
            label="Tira VIP"
            value={t.showVipStrip}
            onChange={v => t.setTweak("showVipStrip", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
