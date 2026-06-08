// ===== Academic page — content & sections =====
// Reuses Header, Footer, Newsletter, CookieBanner from components.jsx.

// --- Breadcrumbs ---
function Breadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <span aria-current="page">Académico</span>
    </nav>
  );
}

// --- Hero ---
function HeroPhotoPlaceholder() {
  return (
    <div className="ac-hero-photo has-img">
      <img className="ac-hero-img" src="brand/academic-hero-conference.jpg" alt="Fernando en el escenario de TEDx València." loading="eager" decoding="async"/>
      <div className="frame-corners">
        <span className="tl"/><span className="tr"/><span className="bl"/><span className="br"/>
      </div>
    </div>
  );
}

function AcademicHero() {
  return (
    <section className="ac-hero">
      <div className="container ac-hero-grid">
        <div className="ac-hero-text">
          <span className="eyebrow ac-eyebrow">Académico</span>
          <h1 className="h-display ac-title">
            Conocimiento<br/>y divulgación
          </h1>
          <p className="ac-lede">
            Formación, publicaciones y conferencias para entender
            la inteligencia artificial, los datos y su impacto en
            las personas, las organizaciones y la sociedad.
          </p>
          <span className="ac-rule"/>
        </div>
        <HeroPhotoPlaceholder/>
      </div>
    </section>
  );
}

// --- Section heading (numbered) ---
function SectionHead({ n, title, lede, link }) {
  return (
    <div className="ac-section-head">
      <div className="ac-section-head-left">
        <h2 className="ac-section-title">
          <span className="ac-num">{n}.</span> {title}
        </h2>
        {lede ? <p className="ac-section-lede">{lede}</p> : null}
      </div>
      {link ? (
        <a href={link.href} className="arrow-link">{link.label} {I.arrow}</a>
      ) : null}
    </div>
  );
}

// --- 1. Cursos ---
function CourseThumb({ tone, featured }) {
  const TONES = {
    estrategia: {
      bg: "radial-gradient(120% 80% at 30% 60%, #1A3A78 0%, #0B1D3A 60%, #050D1F 100%)",
      pattern: "wave",
    },
    data: {
      bg: "linear-gradient(160deg, #FAFAF8 0%, #EAE3D6 60%, #D6E4F2 100%)",
      pattern: "bars",
      light: true,
    },
    generativa: {
      bg: "linear-gradient(180deg, #050D1F 0%, #0B1D3A 70%, #1A2F58 100%)",
      pattern: "code",
    },
  };
  const t = TONES[tone] || TONES.estrategia;

  return (
    <div className={`ac-thumb ${t.light?"light":""}`} style={{background:t.bg}}>
      {/* pattern */}
      {t.pattern === "wave" && (
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="thumb-pattern">
          {Array.from({length:14}).map((_,i)=>(
            <path key={i}
              d={`M0 ${30+i*5} Q 50 ${20+i*4} 100 ${40+i*5} T 200 ${30+i*5}`}
              fill="none" stroke="rgba(214,228,242,.35)" strokeWidth="0.4"/>
          ))}
          <g fill="#FFC72C">
            <circle cx="60" cy="38" r="1.2"/>
            <circle cx="120" cy="58" r="1.2"/>
            <circle cx="170" cy="72" r="1.2"/>
          </g>
        </svg>
      )}
      {t.pattern === "bars" && (
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="thumb-pattern">
          {/* pie chart */}
          <g transform="translate(56,60)">
            <circle r="28" fill="none" stroke="rgba(11,29,58,.15)" strokeWidth="1"/>
            <path d="M0 0 L 0 -28 A 28 28 0 0 1 24 -14 Z" fill="#2F5FA7"/>
            <path d="M0 0 L 24 -14 A 28 28 0 0 1 14 24 Z" fill="#FFC72C"/>
            <path d="M0 0 L 14 24 A 28 28 0 1 1 0 -28 Z" fill="#0B1D3A"/>
            <circle r="10" fill="#FAFAF8"/>
          </g>
          {/* bars */}
          <g transform="translate(110,30)">
            <rect x="0"  y="50" width="10" height="30" fill="#2F5FA7"/>
            <rect x="14" y="35" width="10" height="45" fill="#0B1D3A"/>
            <rect x="28" y="20" width="10" height="60" fill="#FFC72C"/>
            <rect x="42" y="40" width="10" height="40" fill="#2F5FA7"/>
            <rect x="56" y="25" width="10" height="55" fill="#0B1D3A"/>
            <rect x="70" y="48" width="10" height="32" fill="#D6E4F2" stroke="#2F5FA7" strokeWidth="0.4"/>
          </g>
        </svg>
      )}
      {t.pattern === "code" && (
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="thumb-pattern">
          {/* prompt-style stacked rows */}
          {Array.from({length:11}).map((_,i)=>{
            const y = 12 + i*9;
            const w = 30 + ((i*53)%120);
            return <rect key={i} x="20" y={y} width={w} height="2"
              fill={i%3===0?"#FFC72C":"rgba(214,228,242,.45)"} opacity={i%3===0?0.9:0.65}/>;
          })}
          <g stroke="rgba(255,199,44,.55)" fill="none">
            <circle cx="160" cy="40" r="14"/>
            <circle cx="160" cy="40" r="22" strokeDasharray="2 3"/>
          </g>
        </svg>
      )}
      <div className="ac-thumb-frame">
        <span className="fc tl"/><span className="fc tr"/><span className="fc bl"/><span className="fc br"/>
      </div>
      {featured ? <span className="ac-featured">DESTACADO</span> : null}
    </div>
  );
}

function CourseCard({ tone, featured, cat, title, lede, href }) {
  return (
    <article className="ac-course">
      <CourseThumb tone={tone} featured={featured}/>
      <span className="ac-vip">VIP</span>
      <div className="ac-course-body">
        <span className="ac-cat">{cat}</span>
        <h3 className="ac-course-title">{title}</h3>
        <p className="ac-course-lede">{lede}</p>
        <a href={href || "Cursos.html"} className="article-link ac-course-link" aria-label={`Ver curso: ${title}`}>
          <span>Ver curso</span>
          <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
        </a>
      </div>
    </article>
  );
}

function CoursesSection() {
  return (
    <section id="cursos" className="container ac-section">
      <SectionHead
        n="2" title="Cursos"
        lede="Formación práctica y rigurosa para aplicar la IA y los datos en contextos reales."
        link={{href:"Cursos.html", label:"Ver todos los cursos"}}
      />
      <div className="ac-courses-grid four">
        <CourseCard
          tone="estrategia" featured
          cat="Estrategia"
          title="IA aplicada al negocio"
          lede="Cómo identificar oportunidades y crear valor con inteligencia artificial."
          href="Cursos.html"
        />
        <CourseCard
          tone="data"
          cat="Data"
          title="Data para la toma de decisiones"
          lede="Fundamentos y herramientas para convertir datos en decisiones."
        />
        <CourseCard
          tone="generativa"
          cat="IA generativa"
          title="Fundamentos de IA generativa"
          lede="Conceptos clave y aplicaciones prácticas de los modelos generativos."
        />
        <CourseCard
          tone="estrategia"
          cat="Liderazgo"
          title="Transformación digital para directivos"
          lede="Marco de trabajo para liderar el cambio en la era de la IA."
        />
      </div>

      <div className="ac-vip-legend">
        <span className="ac-vip-dot"/>
        <span><strong>Todos los cursos son VIP</strong> — acceso completo incluido en la suscripción.</span>
      </div>

      <div className="ac-schools-inline">
        <span className="ac-schools-inline-label">Escuelas y universidades</span>
        <ul className="ac-schools-inline-list">
          <li>ELISAVA</li>
          <li>Universitat Pompeu Fabra (UPF)</li>
          <li>EAE Business School</li>
          <li>IED – Istituto Europeo di Design</li>
        </ul>
        <a href="#" className="arrow-link ac-schools-inline-more">Ver actividad docente {I.arrow}</a>
      </div>
    </section>
  );
}

// --- 2. Escuelas y universidades ---
function SchoolRow({ name, desc }) {
  return (
    <a href="#" className="ac-school">
      <span className="ac-school-name">{name}</span>
      <span className="ac-school-desc">{desc}</span>
      <span className="ac-school-arrow" aria-hidden="true">{I.arrow}</span>
    </a>
  );
}

function SchoolsSection() {
  return (
    <section className="ac-schools-wrap">
      <div className="container ac-section">
        <SectionHead
          n="2" title="Escuelas y universidades"
          lede="Imparto formación en estrategia digital, datos e inteligencia artificial en distintas instituciones académicas."
        />
        <div className="ac-schools">
          <SchoolRow name="ELISAVA" desc="Diseño e ingeniería. Docencia en estrategia digital y transformación."/>
          <SchoolRow name="Universitat Pompeu Fabra (UPF)" desc="Docencia en análisis de datos y toma de decisiones."/>
          <SchoolRow name="EAE Business School" desc="Programas de dirección y transformación digital."/>
          <SchoolRow name="IED – Istituto Europeo di Design" desc="Innovación, datos y negocio digital."/>
        </div>
        <a href="#" className="arrow-link ac-schools-more">Ver actividad docente completa {I.arrow}</a>
      </div>
    </section>
  );
}

// --- 3. Conferencias ---
function TalkCard({ n, title, lede, href = "#" }) {
  return (
    <article className="ac-talk">
      <span className="ac-talk-n">{n}</span>
      <h3 className="ac-talk-title">{title}</h3>
      <p className="ac-talk-lede">{lede}</p>
      <div className="ac-talk-foot">
        <a href={href} className="article-link ac-talk-link" aria-label={`Ver conferencia: ${typeof title === "string" ? title : ""}`}>
          <span>Ver conferencia</span>
          <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
        </a>
      </div>
    </article>
  );
}

function ConferencesSection() {
  return (
    <section id="conferencias" className="container ac-section">
      <SectionHead
        n="1" title="Conferencias"
        lede="Cuatro temas sobre los que hablo en eventos, comités de dirección y formaciones."
        link={{href:"Conferencias.html", label:"Ver todas las conferencias"}}
      />
      <div className="ac-talks-grid four">
        <TalkCard
          n="01"
          title="Adaptación profesional a la IA"
          lede="Conferencia para entender cómo la inteligencia artificial está redefiniendo el trabajo y qué implica adaptarse de verdad."
          href="Conferencias.html"
        />
        <TalkCard
          n="02"
          title={<>¿Para qué quieres datos<br/>si después no les haces caso?</>}
          lede="Sesión que explora cómo los sesgos, los incentivos y la cultura de grupo distorsionan las decisiones con datos."
          href="Conference.html"
        />
        <TalkCard
          n="03"
          title="Digital Culture"
          lede="Conferencia para entender la transformación digital que hemos vivido y cómo la tecnología es el mejor reflejo de nuestro tiempo."
          href="Conferencias.html"
        />
        <TalkCard
          n="04"
          title="¿Qué has aprendido este año?"
          lede="En un contexto de cambio acelerado, aprender es parte de tu trabajo: una sesión que reflexiona sobre qué conocimientos incorporamos."
          href="Conferencias.html"
        />
      </div>
    </section>
  );
}

// --- 3. Libros ---
function BookCard({ src, title, lede, publisher, href }) {
  return (
    <article className="ac-book">
      <div className="ac-book-cover">
        <img src={src} alt="" loading="lazy"/>
      </div>
      <div className="ac-book-body">
        <h3 className="ac-book-title">{title}</h3>
        <p className="ac-book-lede">{lede}</p>
        <div className="ac-book-foot">
          <span className="ac-book-pub">{publisher}</span>
          <a href={href || "Books.html"} className="theme-cta" aria-label={`Ver libro: ${title}`}>{I.arrow}</a>
        </div>
      </div>
    </article>
  );
}

function BooksSection() {
  return (
    <section id="libros" className="container ac-section">
      <SectionHead
        n="3" title="Libros"
        lede="Ideas y marcos de trabajo desarrollados en profundidad."
        link={{href:"Books.html", label:"Ver todos los libros"}}
      />
      <div className="ac-books-grid four">
        <BookCard
          src="brand/book-iaxwork.jpg"
          title={<>IA x Work</>}
          lede="Cómo la inteligencia artificial cambia tu trabajo."
          publisher="2026"
          href="Book.html"
        />
        <BookCard
          src="brand/book-poold.jpg"
          title={<>Para qué quieres datos…</>}
          lede="…si después no les haces caso. Ebook sobre cultura de datos."
          publisher="Ebook · 2025"
        />
        <BookCard
          src="brand/book-decisiones.jpg"
          title={<>Decisiones x Datos</>}
          lede="Cómo usar los datos para tomar buenas decisiones."
          publisher="2024"
        />
        <BookCard
          src="brand/book-data.jpg"
          title={<>Data</>}
          lede="Cómo los datos te ayudarán en tu vida, en tu empresa y transformarán la sociedad."
          publisher="2023"
        />
      </div>
    </section>
  );
}

// --- 4. Artículos ---
function ArticlesSection() {
  return (
    <section id="articulos" className="container ac-section">
      <SectionHead
        n="4" title="Artículos"
        lede="Lecturas en profundidad sobre IA, datos, estrategia digital y aprendizaje."
        link={{href:"Articles.html", label:"Ver todos los artículos"}}
      />
      <div className="articles-grid">
        {window.TITONET_POSTS.slice(0, 4).map((p, i) => (
          <ArticleCard
            key={i}
            kind={["cotidiana","ciudad","arqueologia","mediterraneo"][i]}
            cat="IA"
            date={["Hace 2 días","30/05/26","18/05/26","12/05/26"][i]}
            isNew={i === 0}
            img={p.imagen}
            url={p.url}
            title={p.titulo}
          />
        ))}
      </div>
    </section>
  );
}

// --- 5. Entrevistas ---
// Las 4 entrevistas destacadas usan las miniaturas reales (YouTube) de la
// página de Entrevistas. Datos sincronizados con entrevistas.jsx (INTERVIEWS).
const FEATURED_INTERVIEWS = [
  { id:"ikJFarNDhYc", cat:"IA",         year:2025, isNew:true,
    title:"El verdadero impacto de la IA está en cómo rediseñamos el trabajo" },
  { id:"oXrXR4nqDgo", cat:"Estrategia", year:2024,
    title:"Estrategia digital: de proyectos sueltos a sistemas que conectan" },
  { id:"6KQ_W_mqbIg", cat:"Datos",      year:2024,
    title:"¿Para qué quieres los datos si no les haces caso?" },
  { id:"L5k-Xl1OHuI", cat:"Formación",  year:2023,
    title:"Aprender en la era de la IA: nuevas rutinas para profesionales" },
];

function InterviewCard({ id, cat, year, title, isNew }) {
  const max = `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
  const hq  = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  return (
    <article className="article">
      <a href="Entrevistas.html" className="thumb ac-iv-thumb" aria-label={`Ver entrevista: ${title}`}>
        <img
          className="ac-iv-img"
          src={max}
          onError={(e) => { if (e.currentTarget.src !== hq) e.currentTarget.src = hq; }}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="ac-iv-shade" aria-hidden="true"/>
        <span className="photo-frame">
          <span className="frame-corner tl"/><span className="frame-corner tr"/>
          <span className="frame-corner bl"/><span className="frame-corner br"/>
        </span>
        <span className="ac-iv-play" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>
        </span>
      </a>
      {isNew ? <span className="badge-new">Nuevo</span> : null}
      <div className="meta">
        <span className="cat">{cat}</span>
        <span className="dot">·</span>
        <span className="date">{year}</span>
      </div>
      <h3>{title}</h3>
      <a href="Entrevistas.html" className="article-link" aria-label={`Ver entrevista: ${title}`}>
        <span>Ver entrevista</span>
        <span className="theme-cta" aria-hidden="true">{I.arrow}</span>
      </a>
    </article>
  );
}

function InterviewsSection() {
  return (
    <section id="entrevistas" className="container ac-section">
      <SectionHead
        n="5" title="Entrevistas"
        lede="Conversaciones en medios, podcasts y eventos sobre IA, datos y futuro del trabajo."
        link={{href:"Entrevistas.html", label:"Ver todas las entrevistas"}}
      />
      <div className="articles-grid">
        {FEATURED_INTERVIEWS.map((it) => (
          <InterviewCard key={it.id} {...it}/>
        ))}
      </div>
    </section>
  );
}

// --- Resources strip ---
function AcademicResources() {
  return (
    <section className="ac-resources-wrap">
      <div className="container">
        <h3 className="ac-resources-title">Recursos para seguir aprendiendo</h3>
        <div className="ac-resources-grid">
          <a href="#" className="ac-resource">
            <span className="ac-resource-ic">{I.article}</span>
            <span className="ac-resource-title">Artículos y guías</span>
            <span className="ac-resource-desc">Lecturas sobre IA, datos y estrategia digital.</span>
            <span className="ac-resource-arrow">{I.arrow}</span>
          </a>
          <a href="#" className="ac-resource">
            <span className="ac-resource-ic">{I.play}</span>
            <span className="ac-resource-title">Vídeos y entrevistas</span>
            <span className="ac-resource-desc">Charlas y entrevistas sobre tendencias y casos reales.</span>
            <span className="ac-resource-arrow">{I.arrow}</span>
          </a>
          <a href="#" className="ac-resource">
            <span className="ac-resource-ic">{I.template}</span>
            <span className="ac-resource-title">Plantillas y herramientas</span>
            <span className="ac-resource-desc">Recursos prácticos para aplicar en tu día a día.</span>
            <span className="ac-resource-arrow">{I.arrow}</span>
          </a>
          <a href="#" className="ac-resource">
            <span className="ac-resource-ic">{I.chat}</span>
            <span className="ac-resource-title">Newsletter</span>
            <span className="ac-resource-desc">Ideas y novedades sobre IA y datos, cada semana.</span>
            <span className="ac-resource-arrow">{I.arrow}</span>
          </a>
          <a href="#" className="ac-resource ac-resource-hi">
            <span className="ac-resource-ic ac-resource-ic-hi">{I.cap}</span>
            <span className="ac-resource-title">¿Nuevo por aquí?</span>
            <span className="ac-resource-desc">Empieza por nuestras guías introductorias y da tus primeros pasos.</span>
            <span className="ac-resource-arrow ac-resource-arrow-hi">Ver guías para empezar {I.arrow}</span>
          </a>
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
      <Breadcrumbs/>
      <main id="main">
        <AcademicHero/>
        <ConferencesSection/>
        <CoursesSection/>
        <BooksSection/>
        <ArticlesSection/>
        <InterviewsSection/>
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
