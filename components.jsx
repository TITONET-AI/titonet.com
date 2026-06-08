// ===== Brand / Header =====
function BrandMark() {
  return null;
}

function Brand({ compact = false }) {
  return (
    <a href="index.html" className={`brand ${compact ? "compact" : ""}`} aria-label="TITONET — Volver al inicio">
      <img className="brand-logo" src="brand/titonet-horizontal.png" alt="TITONET"/>
    </a>
  );
}

// Resolves the current page filename so the header can highlight the active link.
function useCurrentPage() {
  const [page, setPage] = React.useState("");
  React.useEffect(() => {
    const path = window.location.pathname.split("/").pop() || "index.html";
    setPage(path);
  }, []);
  return page;
}

function CookieBanner() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const accepted = localStorage.getItem("tn-cookies");
    if (!accepted) setShow(true);
  }, []);
  const close = (v) => {
    localStorage.setItem("tn-cookies", v);
    setShow(false);
  };
  if (!show) return null;
  return (
    <div className="cookie-banner" role="dialog" aria-labelledby="ck-title">
      <div className="container ck-inner">
        <div className="ck-text">
          <h4 id="ck-title">Cookies en TITONET</h4>
          <p>Usamos cookies para entender cómo visitas el site y para personalizar tu experiencia. Tú decides cuáles aceptas. <a href="Cookies.html">Política de cookies</a>.</p>
        </div>
        <div className="ck-actions">
          <button className="ck-btn-link" onClick={() => close("custom")}>Configurar</button>
          <button className="ck-btn-secondary" onClick={() => close("rejected")}>Rechazar todas</button>
          <button className="ck-btn-primary" onClick={() => close("accepted")}>Aceptar todas</button>
        </div>
      </div>
    </div>
  );
}

function useScrolledHeader() {
  React.useEffect(() => {
    const onScroll = () => {
      const h = document.querySelector(".site-header");
      if (!h) return;
      if (window.scrollY > 32) h.classList.add("scrolled");
      else h.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

// ===== Tema (claro/oscuro) =====
// Store compartido: el icono del header y el toggle del footer apuntan al mismo
// estado, así alternar en uno actualiza el otro sin recargar.
const THEME_LS = "titonet-theme";
const themeListeners = new Set();
let themeAnimArmed = false;
function readTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr) return attr;
  try { return localStorage.getItem(THEME_LS) || "light"; } catch (e) { return "light"; }
}
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem(THEME_LS, theme); } catch (e) {}
  themeListeners.forEach(fn => fn(theme));
}
function useTheme() {
  const [theme, setTheme] = React.useState(readTheme);
  React.useEffect(() => {
    const fn = (t) => setTheme(t);
    themeListeners.add(fn);
    // refleja el estado inicial en el atributo (por si no hubiera script inline en <head>)
    if (document.documentElement.getAttribute("data-theme") !== theme) applyTheme(theme);
    // Habilita la transición de color SÓLO tras el primer paint, para que el
    // tema inicial no se anime (evita el "fade" de carga). Después, alternar
    // claro/oscuro es una transición suave, no un parpadeo.
    if (!themeAnimArmed) {
      themeAnimArmed = true;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => document.documentElement.classList.add("theme-anim"))
      );
    }
    return () => themeListeners.delete(fn);
  }, []);
  return [theme, applyTheme];
}

const ThemeSunIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>
  </svg>
);
const ThemeMoonIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>
  </svg>
);

// Icono sol/luna para el header — visible en todo momento, sin abrir el menú.
function ThemeIconToggle({ className = "" }) {
  const [theme, setTheme] = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className={`theme-icon ${className}`.trim()}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      aria-pressed={dark}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? ThemeSunIcon : ThemeMoonIcon}
    </button>
  );
}

// Toggle segmentado (footer) — mismo estado compartido que el icono del header.
function ThemeToggle() {
  const [theme, setTheme] = useTheme();
  return (
    <div className="theme-toggle" role="group" aria-label="Tema de la interfaz">
      <button
        type="button"
        className={theme === "light" ? "active" : ""}
        aria-pressed={theme === "light"}
        onClick={() => setTheme("light")}
        title="Modo claro"
      >
        {ThemeSunIcon}
        <span>Claro</span>
      </button>
      <button
        type="button"
        className={theme === "dark" ? "active" : ""}
        aria-pressed={theme === "dark"}
        onClick={() => setTheme("dark")}
        title="Modo oscuro"
      >
        {ThemeMoonIcon}
        <span>Oscuro</span>
      </button>
    </div>
  );
}

// --- Dropdown menu item ---
// Hover (desktop) y tap (mobile) abren un panel con los hijos.
function NavDropdown({ label, items, isActive, onItemClick }) {
  const [open, setOpen] = React.useState(false);
  const [hover, setHover] = React.useState(false);
  const wrapRef = React.useRef(null);
  // Cerrar al hacer click fuera (mobile / tap)
  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [open]);
  const isOpen = open || hover;
  return (
    <div
      ref={wrapRef}
      className={`nav-dropdown ${isOpen ? "is-open" : ""} ${isActive ? "is-active" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        type="button"
        className="nav-dropdown-trigger"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setOpen(o => !o)}
      >
        {label}
        <svg className="caret" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <div className="nav-dropdown-panel" role="menu">
        <div className="nav-dropdown-inner">
          {items.map((it, i) => (
            <a
              key={i}
              role="menuitem"
              href={it.href}
              className="nav-dropdown-link"
              onClick={() => { setOpen(false); onItemClick && onItemClick(); }}
            >
              <span className="ndl-label">{it.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = React.useState(false);
  const [navOpen, setNavOpen] = React.useState(false);
  const page = useCurrentPage();
  // Close mobile nav when route changes / on link click is handled by anchor follow
  React.useEffect(() => {
    if (navOpen) document.body.classList.add("nav-locked");
    else document.body.classList.remove("nav-locked");
    return () => document.body.classList.remove("nav-locked");
  }, [navOpen]);

  // --- Estructura reducida (Bloque 2.1): 4 ítems principales + acciones ---
  const CONTENIDO = [
    { href: "Articles.html",              label: "Artículos",    desc: "Lecturas en profundidad",
      match: ["Articles.html","Article.html"] },
    { href: "Cursos.html",                label: "Cursos",       desc: "Formación online y on-site",
      match: ["Cursos.html"] },
    { href: "Books.html",                 label: "Libros",       desc: "Publicaciones propias",
      match: ["Books.html","Book.html"] },
    { href: "Conferencias.html", label: "Conferencias", desc: "Keynotes y eventos",
      match: ["Conferencias.html","Conference.html"] },
    { href: "Entrevistas.html",          label: "Entrevistas",  desc: "Apariciones en medios",
      match: ["Entrevistas.html"] },
  ];
  const PERFIL = [
    { href: "PerfilABC.html", label: "Descripción", desc: "Qué es el Perfil ABC",
      match: ["PerfilABC.html"] },
    { href: "Academic.html",   label: "Académico",   match: ["Academic.html"] },
    { href: "Business.html",   label: "Business",    match: ["Business.html"] },
    { href: "Consulting.html", label: "Consultoría", match: ["Consulting.html"] },
  ];
  const SOBRE = [
    { href: "SobreMi.html",  label: "Sobre Fernando", desc: "Quién soy y qué hago",
      match: ["SobreMi.html"] },
  ];

  const isPage = (matches=[]) => matches.includes(page);
  const isContenidoActive = CONTENIDO.some(i => isPage(i.match));
  const isPerfilActive    = PERFIL.some(i => isPage(i.match)) || isPage(["PerfilABC.html"]);
  const isSobreActive     = SOBRE.some(i => isPage(i.match));

  const closeNav = () => setNavOpen(false);

  return (
    <header className="site-header">
      <div className="container inner">
        <Brand/>
        <div className="hd-bar-actions">
          <ThemeIconToggle className="theme-icon-bar"/>
          <button
            className={`nav-toggle ${navOpen ? "is-open" : ""}`}
            aria-label={navOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={navOpen}
            onClick={() => setNavOpen(o => !o)}
          >
            <span/><span/><span/>
          </button>
        </div>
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
          <ThemeIconToggle className="theme-icon-nav"/>
          <button
            className="nav-search"
            aria-label={open ? "Cerrar búsqueda" : "Abrir búsqueda"}
            aria-expanded={open}
            onClick={() => { setOpen(o => !o); closeNav(); }}
          >
            {I.search}
          </button>
          <a
            href="Entrar.html"
            className="nav-login"
            onClick={closeNav}
          >
            Iniciar sesión
          </a>
          <a
            href="Entrar.html#crear"
            className="btn-sub btn-signup"
            onClick={closeNav}
          >
            Crear cuenta {I.arrow}
          </a>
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

// ===== Hero =====
function NetworkBg({ variant = "left", color = "#0E2340", opacity = .35 }) {
  // Reusable angular network – paths + nodes; deterministic so layout doesn't jump
  const paths = variant === "right"
    ? [
        "M10 20 L60 50 L120 30 L180 80 L220 60 L290 100",
        "M30 130 L80 100 L140 150 L200 130 L260 170",
        "M50 220 L110 200 L170 240 L230 210",
      ]
    : [
        "M10 40 L70 20 L130 60 L190 30 L270 80",
        "M20 130 L90 110 L160 150 L240 130",
        "M40 220 L110 200 L180 230 L250 210",
      ];
  const nodes = variant === "right"
    ? [[60,50],[120,30],[180,80],[80,100],[140,150],[230,210],[290,100]]
    : [[70,20],[130,60],[190,30],[90,110],[160,150],[240,130],[110,200]];
  return (
    <svg className="net" viewBox="0 0 300 280" preserveAspectRatio="none">
      <g stroke={color} strokeWidth="0.6" fill="none" opacity={opacity}>
        {paths.map((d,i) => <path key={i} d={d} />)}
      </g>
      <g fill={color} opacity={opacity + .25}>
        {nodes.map(([x,y],i) => <circle key={i} cx={x} cy={y} r="1.6" />)}
      </g>
      <g fill="#E0A04A">
        <circle cx={nodes[1][0]} cy={nodes[1][1]} r="2" />
        <circle cx={nodes[4][0]} cy={nodes[4][1]} r="2" />
      </g>
    </svg>
  );
}

function DotsGrid({ rows = 4, cols = 8 }) {
  const dots = [];
  for (let i = 0; i < rows * cols; i++) dots.push(<span key={i}/>);
  return <div className="dots-grid" style={{gridTemplateColumns:`repeat(${cols}, 4px)`, gridTemplateRows:`repeat(${rows}, 4px)`}}>{dots}</div>;
}

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* LEFT */}
          <div className="hero-left">
            <h1 className="h-display">
              La tecnología<br/>cambia constantemente.<br/>
              <span className="accent">Nuestra forma de<br/>entender el mundo también.</span>
            </h1>

            <p className="hero-lede">
              Hola, soy <strong>Fernando</strong> <span className="handle">(@titonet)</span><br/>
              Desde 2001 comparto lo aprendido sobre<br/>
              <em>Digital, Data, IA y Aprendizaje.</em>
            </p>

            <p className="hero-promise">
              Artículos, cursos y libros sobre IA, datos y estrategia digital — <strong>filtrados según lo que tú quieres aprender.</strong>
            </p>

            <div className="hero-pillars">
              <div className="pillar-mini">
                <div className="icon-row">{I.eye}<span className="arrow"/></div>
                <h4>Observar</h4>
                <p>Señales en un mundo que cambia.</p>
              </div>
              <div className="pillar-mini">
                <div className="icon-row">{I.share}<span className="arrow"/></div>
                <h4>Conectar</h4>
                <p>Modelos, conceptos y patrones.</p>
              </div>
              <div className="pillar-mini">
                <div className="icon-row">{I.upload}</div>
                <h4>Compartir</h4>
                <p>Conocimiento para aprender más rápido.</p>
              </div>
            </div>
          </div>

          {/* CENTER — portrait */}
          <div className="hero-portrait">
            <NetworkBg variant="left" opacity={.45}/>
            <DotsGrid rows={5} cols={10}/>
            <div className="photo has-img">
              <img className="photo-img" src="brand/home-hero-portrait.png" alt="Fernando, retrato editorial entre estanterías de libros." loading="eager" decoding="async"/>
              <div className="frame-corners">
                <span className="tl"/><span className="tr"/><span className="bl"/><span className="br"/>
              </div>
            </div>
          </div>
        </div>

        {/* CTAs below the hero grid */}
        <div className="hero-cta-row">
          <a href="#sub" className="btn-primary">
            Apúntate a la Newsletter {I.arrow}
          </a>
          <a href="Entrar.html#crear" className="arrow-link">
            Crea tu perfil gratis y personaliza tu feed {I.arrow}
          </a>
          <a href="PerfilABC.html#vip" className="arrow-link">
            Accede a VIP por 99 € / año {I.arrow}
          </a>
          <span className="cta-proof">
            <span className="proof-dot"/>
            <strong>6.000+</strong> suscritos a la newsletter
          </span>
        </div>
      </div>
    </section>
  );
}

// ===== Perfil ABC =====
function ABCOverview() {
  return (
    <div className="card dark abc-overview">
      <div className="eyebrow light" style={{marginBottom:10}}>Perfil ABC</div>
      <p className="lede" style={{color:"#C3CCDD", marginBottom:14}}>
        Tres actividades para un mundo antifrágil.
      </p>
      <div className="triangle">
        <svg viewBox="0 0 160 160">
          <polygon points="80,18 18,142 142,142"
            fill="none" stroke="#FFC72C" strokeWidth="0.8" opacity=".8"/>
          <line x1="80" y1="18"  x2="80" y2="80" stroke="#FFC72C" strokeWidth="0.6" opacity=".5"/>
          <line x1="18" y1="142" x2="80" y2="80" stroke="#FFC72C" strokeWidth="0.6" opacity=".5"/>
          <line x1="142" y1="142" x2="80" y2="80" stroke="#FFC72C" strokeWidth="0.6" opacity=".5"/>
          <circle cx="80" cy="80" r="2.2" fill="#FFC72C"/>
        </svg>
        <div className="node a">A</div>
        <div className="node b">B</div>
        <div className="node c">C</div>
      </div>
      <div className="foot">
        <a href="PerfilABC.html" className="arrow-link light">Conocer más {I.arrow}</a>
      </div>
    </div>
  );
}

function AreaCard({ letter, label, lede, items, dark = false, business = false, href }) {
  return (
    <div className={`card ${dark?"dark":""} ${business?"business":""}`}>
      <svg className="bg-net" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet">
        <g stroke={dark||business?"#E0A04A":"#0E2340"} strokeWidth="0.5" fill="none" opacity=".45">
          <path d="M30 40 L80 70 L140 50 L180 90"/>
          <path d="M40 110 L100 130 L160 110"/>
          <path d="M50 170 L120 150 L170 180"/>
        </g>
        <g fill={dark||business?"#E0A04A":"#0E2340"} opacity=".7">
          <circle cx="80" cy="70" r="1.6"/>
          <circle cx="140" cy="50" r="1.6"/>
          <circle cx="100" cy="130" r="1.6"/>
          <circle cx="160" cy="110" r="1.6"/>
        </g>
      </svg>
      <div className="area-title">
        <span className="area-letter">{letter}</span>
        <small>{label}</small>
      </div>
      <p className="lede h-3" style={{margin:"0 0 22px", color: dark||business?"#fff":undefined}}>{lede}</p>
      <ul className="list">
        {items.map((it,i) => (
          <li key={i} className={it.sub ? "with-sub" : ""}>
            {it.icon}
            <div className="li-text">
              <span className="li-label">{it.label}</span>
              {it.sub ? <span className="li-sub">{it.sub}</span> : null}
            </div>
          </li>
        ))}
      </ul>
      <div className="foot">
        <a href={href || "#"} className={`arrow-link ${dark||business?"light":""}`}>Ver área {I.arrow}</a>
      </div>
    </div>
  );
}

function PerfilABC() {
  return (
    <section id="abc" className="container">
      <div className="abc">
        <ABCOverview/>
        <AreaCard
          href="Academic.html"
          letter="A" label="Académico"
          lede="Conocimiento y divulgación."
          items={[
            { icon: I.play,       label: "Cursos",       sub: "Formación online y on-site" },
            { icon: I.mic,        label: "Conferencias", sub: "Keynotes y eventos" },
            { icon: I.bookSingle, label: "Libros",       sub: "Publicaciones propias" },
            { icon: I.search,     label: "Investigación", sub: "Artículos y estudios" },
          ]}
        />
        <AreaCard
          business href="Business.html"
          letter="B" label="Business"
          lede="Las empresas que he creado."
          items={[
            { icon: I.bookSingle, label: "Foxize",     sub: "Formación · 2012 – Act." },
            { icon: I.relation,   label: "seisgrados", sub: "Publicidad · 2002 – 2008" },
            { icon: I.car,        label: "Rentingcar", sub: "Carsharing · 2001 – 2002" },
            { icon: I.telco,      label: "Teleprix",   sub: "Telecom · 1999 – 2001" },
          ]}
        />
        <AreaCard
          letter="C" label="Consultancy"
          lede="Estrategia y transformación."
          items={[
            { icon: I.decisions, label: "Estrategia digital",  sub: "Roadmap y dirección" },
            { icon: I.dashboard, label: "Data visualization",  sub: "Datos que cuentan" },
            { icon: I.spark,     label: "IA aplicada",         sub: "Casos de uso reales" },
            { icon: I.flow,      label: "Startups",            sub: "Mentoría y advisory" },
          ]}
        />
      </div>
    </section>
  );
}

// ===== Core temas =====
function CoreTemas() {
  const themes = [
    { ic: I.brain,  t: "IA",                 d: "Cómo la Inteligencia Artificial cambia nuestra forma de trabajo." },
    { ic: I.db,     t: "Datos",              d: "Cómo los datos nos permiten leer de forma más objetiva la realidad." },
    { ic: I.target, t: "Estrategia digital", d: "Cómo adaptarnos a un entorno de tecnología exponencial." },
    { ic: I.book,   t: "Formación",          d: "Cómo aprender mejor y más rápido para adaptarnos mejor." },
  ];
  return (
    <section id="temas" className="container themes">
      <div className="section-label">
        <span className="eyebrow">Core Temas</span>
        <a href="Temas.html" className="arrow-link">Ver todos los temas {I.arrow}</a>
      </div>
      <div className="themes-grid">
        {themes.map((th,i) => (
          <div className="theme" key={i}>
            <div className="ic">{th.ic}</div>
            <h4>{th.t}</h4>
            <p>{th.d}</p>
            <a href="Temas.html" className="arrow-link theme-link">Ver más {I.arrow}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

// ===== Artículos =====
// Photographic-style placeholders — evoke natural light, grid, real context.
// Each slot is clearly labeled with the photo TYPE so it's obvious what to drop in.
function ArticleThumb({ kind, img }) {
  // Imagen real del post (campo `imagen` del JSON). Si está vacío → gris neutro.
  if (img !== undefined) {
    return (
      <div className="thumb photo-placeholder" style={{background: "#E5E5E5"}}>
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
  const PLACEHOLDERS = {
    cotidiana: {
      bg: "linear-gradient(135deg, #E8E1D2 0%, #C9BEA8 55%, #6A5D45 100%)",
      label: "Tecnología cotidiana",
      grid: "rgba(11,29,58,.08)",
      caption: "laptop · escritorio · luz de ventana",
    },
    arqueologia: {
      bg: "linear-gradient(160deg, #3F352A 0%, #2A2218 60%, #110D08 100%)",
      label: "Arqueología tecnológica",
      grid: "rgba(255,199,44,.08)",
      caption: "interfaces · piezas · objetos",
      dark: true,
    },
    ciudad: {
      bg: "linear-gradient(180deg, #C7D6E6 0%, #6B86A8 55%, #2B3D58 100%)",
      label: "Ciudad contemporánea",
      grid: "rgba(11,29,58,.1)",
      caption: "skyline · escenarios de cambio",
    },
    mediterraneo: {
      bg: "linear-gradient(160deg, #D6E4F2 0%, #B6CFE0 35%, #E5D6BA 80%, #C9A878 100%)",
      label: "Mediterráneo contemporáneo",
      grid: "rgba(11,29,58,.06)",
      caption: "luz · calma · claridad",
    },
  };
  const p = PLACEHOLDERS[kind] || PLACEHOLDERS.cotidiana;

  return (
    <div className="thumb photo-placeholder" style={{background: p.bg}}>
      {/* baseline grid — coherencia con el sistema editorial */}
      <svg className="grid-overlay" viewBox="0 0 100 60" preserveAspectRatio="none">
        {Array.from({length:9}).map((_,i)=>(
          <line key={`v${i}`} x1={(i+1)*10} y1="0" x2={(i+1)*10} y2="60" stroke={p.grid} strokeWidth="0.15"/>
        ))}
        {Array.from({length:5}).map((_,i)=>(
          <line key={`h${i}`} x1="0" y1={(i+1)*10} x2="100" y2={(i+1)*10} stroke={p.grid} strokeWidth="0.15"/>
        ))}
      </svg>
      <div className={`photo-frame ${p.dark ? "dark" : ""}`}>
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

function ArticleCard({ kind, cat, date, title, isNew, img, url }) {
  const href = url || "Article.html";
  return (
    <article className="article">
      <ArticleThumb kind={kind} img={img}/>
      {isNew ? <span className="badge-new">Nuevo</span> : null}
      <div className="meta">
        <span className="cat">{cat}</span>
        <span className="dot">·</span>
        <span className="date">{date}</span>
      </div>
      <h3>{title}</h3>
      <a href={href} className="article-link" aria-label={`Leer artículo: ${title}`}>
        <span>Leer</span>
        <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
      </a>
    </article>
  );
}

// Posts reales de @titonet Pills (Substack). imagen:"" → fondo gris #E5E5E5.
const TITONET_POSTS = [
  { titulo:"El fin del Internet Publicitario",
    subtitulo:"Estas tres condiciones se han roto, y eso cambia completamente la economía sobre la que se construyó Internet.",
    url:"https://titonet.substack.com/p/el-fin-del-internet-publicitario", imagen:"brand/post-fin-internet-publicitario.png" },
  { titulo:"Consumo tokens por encima de mis posibilidades",
    subtitulo:"Cómo aprender a optimizar el uso de las IA",
    url:"https://titonet.substack.com/p/consumo-tokens-por-encima-de-mis",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4e15d4f9-2e91-4076-9eec-d5f353f98362_1448x1086.png" },
  { titulo:"Ranking @titonet de herramientas IA - 18/05/26",
    subtitulo:"Nos obsesionan las herramientas pero no dedicamos mucho tiempo a pensar cuál me es más útil.",
    url:"https://titonet.substack.com/p/ranking-titonet-de-herramientas-ia",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffd7a74f4-907b-473c-9ff0-6f55e5d7e976_1622x970.png" },
  { titulo:"La trampa de los casos de uso",
    subtitulo:"Lo que es fácil de medir lo hace todo el mundo. Y eso nos lleva a medir cosas que importan poco.",
    url:"https://titonet.substack.com/p/la-trampa-de-los-casos-de-uso",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F00681c59-3d12-414a-ab90-931a160bf1f5_1448x1086.png" },
  { titulo:"Cómo configurar ChatGPT para que lo usen varias personas con una cuenta",
    subtitulo:"Qué tener en cuenta cuando varias personas trabajan sobre la misma cuenta",
    url:"https://titonet.substack.com/p/como-configurar-chatgpt-para-uso",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F247e61dd-dca3-4b8f-a4ab-12861bd7ab65_1536x1024.png" },
  { titulo:"@titonet pills - 2 de mayo",
    subtitulo:"Vamos a explorar otros formatos.",
    url:"https://titonet.substack.com/p/titonet-pills-3-de-mayo",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5bab409f-fcbd-48cc-bcf9-b4e4b94ef0fd_1535x1024.png" },
  { titulo:"El error de los casos de uso de la IA",
    subtitulo:"En la implantación de la IA también.",
    url:"https://titonet.substack.com/p/el-error-en-los-casos-de-uso-de-la",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7d24c37-ec7c-476b-bba9-d77b661672c7_1448x1086.png" },
  { titulo:"Cómo usar ChatGPT para crear infografías profesionales",
    subtitulo:"Y por qué este cambio tiene más que ver con pensar mejor que con diseñar mejor",
    url:"https://titonet.substack.com/p/como-usar-chatgpt-para-crear-infografias",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbac60b84-c188-4932-8a9c-ba0fb0643abe_1024x1536.png" },
  { titulo:"La IA no quiere datos para funcionar mejor",
    subtitulo:"Nos obsesiona acumular datos, pero la IA no funciona bien con ellos.",
    url:"https://titonet.substack.com/p/la-ia-no-quiere-datos-para-funcionar",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff19d4a8b-0914-49ba-9eaa-aade0ac5a979_1672x941.png" },
  { titulo:"Presentación IA x work",
    subtitulo:"Os comparto el video de la presentación del libro.",
    url:"https://titonet.substack.com/p/presentacion-ia-x-work",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb0d69b24-8108-4e86-b402-aeb68694fb7c_1600x900.jpeg" },
  { titulo:"Los prompts están sobrevalorados",
    subtitulo:"Por qué centrarte en el prompt te impide entender cómo funciona realmente una IA",
    url:"https://titonet.substack.com/p/los-prompts-estan-sobrevalorados",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0c43d4f0-3cbc-4d81-be4d-b129f3b06bb7_768x341.jpeg" },
  { titulo:"¿A quién contratarías?",
    subtitulo:"Dos candidatos igual de válidos. Uno ya ha definido cómo trabaja con IA.",
    url:"https://titonet.substack.com/p/a-quien-contratarias",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb2eebfe1-6194-4f04-b575-bcf6dbe83d18_2816x1536.png" },
  { titulo:"Dirigir equipos en tiempos de IA",
    subtitulo:"De supervisar resultados a diseñar cómo se construyen",
    url:"https://titonet.substack.com/p/dirigir-equipos-en-tiempos-de-ia",
    imagen:"https://substackcdn.com/image/fetch/w_320,h_213,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_center/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F616c45e2-67c5-424c-80fd-a28a102feba5_2048x1355.jpeg" },
];
if (typeof window !== "undefined") window.TITONET_POSTS = TITONET_POSTS;

function Articulos() {
  return (
    <section id="articulos" className="container articles">
      <div className="section-label">
        <span className="eyebrow">Artículos Recientes</span>
        <a href="Articles.html" className="arrow-link">Ver todos los artículos {I.arrow}</a>
      </div>
      <div className="articles-grid">
        <ArticleCard
          kind="cotidiana" cat="IA"  date="Hace 2 días" isNew
          img={TITONET_POSTS[0].imagen} url={TITONET_POSTS[0].url}
          title={TITONET_POSTS[0].titulo}
        />
        <ArticleCard
          kind="ciudad"    cat="IA"  date="30/05/26"
          img={TITONET_POSTS[1].imagen} url={TITONET_POSTS[1].url}
          title={TITONET_POSTS[1].titulo}
        />
        <ArticleCard
          kind="arqueologia" cat="IA" date="18/05/26"
          img={TITONET_POSTS[2].imagen} url={TITONET_POSTS[2].url}
          title={TITONET_POSTS[2].titulo}
        />
        <ArticleCard
          kind="mediterraneo" cat="IA" date="12/05/26"
          img={TITONET_POSTS[3].imagen} url={TITONET_POSTS[3].url}
          title={TITONET_POSTS[3].titulo}
        />
      </div>
    </section>
  );
}

// ===== Newsletter strip (rediseño Bloque 3) =====
// Captación de email REAL = pasar de "Desconocido" a "Conocido" (nivel 02, gratis).
// La suscripción Cómplice queda como vía secundaria, no como el mensaje principal.
function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const [err, setErr] = React.useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) { setErr(true); return; }
    setErr(false);
    setSent(true);
  };

  return (
    <section id="sub" className="news news--v2">
      <div className="container news-grid">
        {/* Columna principal: alta gratuita */}
        <div className="news-main">
          <span className="eyebrow news-eyebrow">Newsletter · gratis</span>
          <h2 className="news-title">
            Pasa de <span className="news-strike">desconocido</span> a <em>conocido</em>.
          </h2>
          <p className="news-lede">
            Déjame tu email y empieza a recibir solo lo que te interesa: artículos,
            cursos y libros filtrados por tus temas. <strong>Gratis para siempre.</strong>
          </p>

          {sent ? (
            <div className="news-success" role="status">
              <span className="news-success-ic" aria-hidden="true">
                <svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 6.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <div className="news-success-text">
                <strong>Ya casi está.</strong>
                <span>Te he enviado un correo a <em>{email}</em> para confirmar. Ábrelo y eliges tus temas.</span>
              </div>
            </div>
          ) : (
            <form className="news-form" onSubmit={onSubmit} noValidate>
              <div className={`news-field ${err ? "is-error" : ""}`}>
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); if (err) setErr(false); }}
                  placeholder="tu@email.com"
                  aria-label="Tu correo electrónico"
                  aria-invalid={err}
                />
                <button type="submit" className="btn-primary news-submit">
                  Crear mi perfil {I.arrow}
                </button>
              </div>
              {err ? <span className="news-error-msg">Escribe un email válido, por favor.</span> : null}
            </form>
          )}

          <ul className="news-assurances">
            <li>{I.lock}<span>Email y temas. Nada más.</span></li>
            <li>
              <svg className="news-as-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span>Sin spam. Baja con un clic.</span>
            </li>
            <li><span className="news-as-mono">CC&nbsp;BY&nbsp;4.0</span><span>Contenido para compartir.</span></li>
          </ul>
        </div>

        {/* Columna secundaria: VIP (vía aparte, no el mensaje principal) */}
        <aside className="news-vip" aria-label="Hazte cómplice">
          <span className="news-vip-eyebrow">¿Quieres más?</span>
          <h3 className="news-vip-title">Hazte cómplice</h3>
          <p className="news-vip-desc">
            Exclusivos, cursos completos, libros y directos. Para quien quiere
            apoyar lo que hago.
          </p>
          <div className="news-vip-price">
            <span className="news-vip-amount">99 €</span>
            <span className="news-vip-per">/ año</span>
          </div>
          <a href="Acceso.html" className="arrow-link light news-vip-link">Ver los tres niveles {I.arrow}</a>
          <div className="news-vip-foot">
            <span className="dot-live"/>
            <span>Más de <strong>250 miembros</strong> ya dentro.</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

// ===== Footer =====
function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <Brand/>
            <p className="foot-mission">Observar · Conectar · Compartir.<br/>Desde 2001.</p>
            <a className="cc-badge" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener" title="Licencia Creative Commons Atribución 4.0 Internacional">
              {I.cc}{I.by}<span className="cc-text">CC BY 4.0</span>
            </a>
          </div>
          <div className="foot-col">
            <h5>Contenido</h5>
            <ul>
              <li><a href="Articles.html">Artículos</a></li>
              <li><a href="Temas.html">Temas</a></li>
              <li><a href="Cursos.html">Cursos</a></li>
              <li><a href="Academic.html#libros">Libros</a></li>
              <li><a href="Conferencias.html">Conferencias</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Sobre</h5>
            <ul>
              <li><a href="SobreMi.html">Sobre Fernando</a></li>
              <li><a href="Acceso.html">Qué somos</a></li>
              <li><a href="PerfilABC.html">Perfil ABC</a></li>
              <li><a href="Business.html">Proyectos</a></li>
              <li><a href="Entrevistas.html">Entrevistas</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Legal</h5>
            <ul>
              <li><a href="AvisoLegal.html">Aviso legal</a></li>
              <li><a href="Privacidad.html">Política de privacidad</a></li>
              <li><a href="Cookies.html">Política de cookies</a></li>
              <li><a href="Cookies.html#gestion">Preferencias de cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span className="foot-copy">© {new Date().getFullYear()} TITONET — Fernando de la Rosa</span>
          <div className="social">
            <a href="#" aria-label="LinkedIn">{I.linkedin}</a>
            <a href="#" aria-label="X">{I.x}</a>
            <a href="#" aria-label="YouTube">{I.yt}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ===== LoginGate (reusable) =====
// Variants:
//   inline       → bloque en flujo normal (Book resources, secciones)
//   overlay      → fixed bottom of viewport, con gradient fade (Articles scroll)
//   modal        → fixed full-screen, dismissable (Temas chip click)
function LoginGate({
  variant = "inline",
  title = "Inicia sesión para guardar, personalizar y acceder a contenido exclusivo",
  eyebrow = "Solo para registrados",
  primaryLabel = "Crear cuenta gratis",
  primaryHref = "Entrar.html#crear",
  secondaryLabel = "Ya tengo cuenta",
  secondaryHref = "Entrar.html",
  onDismiss = null,
  show = true,
}) {
  if (!show) return null;
  const card = (
    <div className="lg-card">
      <div className="lg-icon" aria-hidden="true">{I.lock}</div>
      <div className="lg-text">
        <span className="lg-eyebrow">{eyebrow}</span>
        <p className="lg-title">{title}</p>
      </div>
      <div className="lg-actions">
        <a href={primaryHref} className="btn-primary lg-primary">
          {primaryLabel} {I.arrow}
        </a>
        <a href={secondaryHref} className="arrow-link lg-secondary">
          {secondaryLabel} {I.arrow}
        </a>
      </div>
      {onDismiss ? (
        <button className="lg-close" aria-label="Cerrar" onClick={onDismiss}>
          <svg viewBox="0 0 14 14" aria-hidden="true">
            <path d="M3 3l8 8M3 11l8-8" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
          </svg>
        </button>
      ) : null}
    </div>
  );

  if (variant === "inline") {
    return <div className="login-gate lg-inline" role="region" aria-label="Acceso requerido">{card}</div>;
  }
  if (variant === "modal") {
    return (
      <div className="login-gate lg-modal" role="dialog" aria-modal="true" aria-label="Acceso requerido">
        <div className="lg-backdrop" onClick={onDismiss || undefined}/>
        <div className="lg-modal-inner">{card}</div>
      </div>
    );
  }
  // overlay — sticky bottom with gradient fade above
  return (
    <div className="login-gate lg-overlay" role="region" aria-label="Acceso requerido">
      <div className="lg-fade" aria-hidden="true"/>
      <div className="lg-overlay-inner container">{card}</div>
    </div>
  );
}

// ===== PersonalizedPreview =====
// Banda que muestra cómo se ve la home logueada, antes de la newsletter.
// Mockup reducido (no interactivo) de WelcomeStrip + 3 cards con chips.
function PersonalizedPreview() {
  const INTERESTS = ["IA", "Datos", "Estrategia digital", "Aprendizaje"];
  const P = (window.TITONET_POSTS || []);
  const CARDS = [
    { cat: "IA",        date: "Hace 2 días", isNew: true, ...P[0] },
    { cat: "Datos",     date: "Hace 3 días",              ...P[8] },
    { cat: "Estrategia digital", date: "Hace 5 días",     ...P[12] },
  ];
  return (
    <section className="container tn-preview-wrap" aria-labelledby="tn-preview-title">
      <div className="section-label">
        <span className="eyebrow">Tu versión de TITONET</span>
        <a href="Entrar.html#crear" className="arrow-link">Crea tu perfil y actívalo {I.arrow}</a>
      </div>

      <a href="Entrar.html#crear" className="tn-preview" aria-label="Crea tu perfil y actívalo">
        <div className="tn-preview-frame" aria-hidden="true">
          {/* Esquinas editoriales — mismo lenguaje que las photo-placeholders */}
          <span className="tn-corner tl"/><span className="tn-corner tr"/>
          <span className="tn-corner bl"/><span className="tn-corner br"/>
          <span className="tn-stamp">Vista previa · pulsa para crear tu perfil</span>
        </div>

        {/* Mock de WelcomeStrip */}
        <div className="tn-welcome">
          <div className="tn-welcome-left">
            <span className="tn-eyebrow">
              <span className="tn-eyebrow-dot" aria-hidden="true"/>
              Tu inicio · martes, 24 de mayo
            </span>
            <h3 id="tn-preview-title" className="tn-welcome-title">
              Hola, Toni. Esto es <em>para ti</em>.
            </h3>
            <p className="tn-welcome-lede">
              Una selección semanal de artículos, cursos y libros basada en tus
              intereses y lo que has leído últimamente.
            </p>
          </div>
          <div className="tn-welcome-right">
            <span className="tn-chips-label">Tus temas</span>
            <div className="tn-chips">
              {INTERESTS.map(i => (
                <span key={i} className="tn-chip is-on">
                  {i}
                  <svg className="tn-chip-x" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M3 3l6 6M3 9l6-6"/>
                  </svg>
                </span>
              ))}
              <span className="tn-chip tn-chip-add">Añadir tema</span>
            </div>
          </div>
        </div>

        {/* Mock del encabezado de sección "Artículos recomendados" */}
        <div className="tn-section-head">
          <div className="tn-section-head-left">
            <h4 className="tn-section-title">Artículos recomendados para ti</h4>
            <span className="tn-section-sub">13 piezas · actualizado hoy</span>
          </div>
          <span className="tn-section-link">
            Ver todos los artículos {I.arrow}
          </span>
        </div>

        {/* Mock de cards */}
        <div className="tn-cards">
          {CARDS.map((c, idx) => (
            <div className="tn-card" key={idx}>
              {c.isNew ? <span className="tn-card-new">Nuevo</span> : null}
              <ArticleThumb img={c.imagen}/>
              <div className="tn-card-meta">
                <span className="tn-chip-small">{c.cat}</span>
                <span className="tn-card-date">{c.date}</span>
              </div>
              <h4 className="tn-card-title">{c.titulo}</h4>
            </div>
          ))}
        </div>

        {/* CTA bajo el mockup */}
        <div className="tn-preview-cta">
          <p className="tn-preview-lede">
            Elige los temas que te interesan y recibe solo lo relevante. <strong>Gratis.</strong>
          </p>
          <span className="btn-primary">
            Crea tu perfil y actívalo {I.arrow}
          </span>
        </div>
      </a>
    </section>
  );
}

Object.assign(window, {
  Header, Hero, PerfilABC, CoreTemas, Articulos, ArticleCard, ArticleThumb, Newsletter, Footer,
  CookieBanner, ThemeToggle, ThemeIconToggle, useScrolledHeader,
  LoginGate, PersonalizedPreview, NavDropdown, useCurrentPage,
});
