// ===== Consulting page — Estrategia y transformación =====
// Reusa Header, Footer, Newsletter, CookieBanner de components.jsx.

// --- Breadcrumbs ---
function CnBreadcrumbs() {
  return (
    <nav className="breadcrumbs container" aria-label="Migas de pan">
      <a href="index.html">Inicio</a>
      <span className="sep">›</span>
      <a href="PerfilABC.html">Perfil ABC</a>
      <span className="sep">›</span>
      <span aria-current="page">Consultoría</span>
    </nav>
  );
}

// --- Hero illustration: editorial network ---
function CnHeroPhoto() {
  // Nodos editoriales — patrón ABC, con un nodo "C" destacado en amarillo
  return (
    <div className="cn-hero-photo">
      <svg className="cn-net" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true">
        {/* Líneas suaves de fondo */}
        <g stroke="rgba(11,29,58,.08)" strokeWidth="0.6" fill="none">
          {Array.from({length:8}).map((_,i)=>(
            <line key={`h${i}`} x1="0" y1={(i+1)*28} x2="400" y2={(i+1)*28}/>
          ))}
        </g>

        {/* Polilínea principal (estrategia → patrones → decisión) */}
        <g stroke="rgba(11,29,58,.65)" strokeWidth="0.9" fill="none">
          <path d="M30 80 L90 60 L150 110 L220 90 L290 140 L360 110"/>
          <path d="M50 180 L120 160 L190 200 L260 175 L330 200"/>
          <path d="M70 40 L140 70 L210 50 L280 80"/>
        </g>

        {/* Nodos discretos */}
        <g fill="rgba(11,29,58,.55)">
          {[
            [30,80],[90,60],[150,110],[220,90],[360,110],
            [50,180],[120,160],[190,200],[260,175],[330,200],
            [70,40],[140,70],[210,50],[280,80],
          ].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="1.8"/>
          ))}
        </g>

        {/* Nodos amarillos — insight / activación */}
        <g>
          <circle cx="220" cy="90"  r="4.5" fill="#FFC72C"/>
          <circle cx="220" cy="90"  r="9"   fill="none" stroke="#FFC72C" strokeWidth="0.8" opacity=".6"/>
          <circle cx="120" cy="160" r="3"   fill="#FFC72C"/>
          <circle cx="290" cy="140" r="3"   fill="#FFC72C"/>
        </g>

        {/* Etiqueta "C" — letra editorial */}
        <text x="295" y="58" fontFamily="Merriweather, Georgia, serif"
              fontSize="42" fill="rgba(11,29,58,.92)" fontWeight="400"
              letterSpacing="-1">C</text>
        <line x1="295" y1="64" x2="328" y2="64" stroke="#FFC72C" strokeWidth="1.6"/>

        {/* anotación monoespaciada */}
        <text x="33" y="222" fontFamily="JetBrains Mono, monospace" fontSize="8"
              fill="rgba(11,29,58,.55)" letterSpacing="0.5">
          patrones → criterio → decisión
        </text>
      </svg>

      <div className="frame-corners">
        <span className="tl"/><span className="tr"/><span className="bl"/><span className="br"/>
      </div>

      <div className="photo-meta">
        <span className="type">Sistema · Consulting</span>
        <span className="cap">advisory · estrategia · IA aplicada</span>
      </div>
      <div className="photo-bottom">
        <span className="principle">Perspectiva &amp; criterio</span>
      </div>
    </div>
  );
}

function ConsultingHero() {
  return (
    <section className="ac-hero">
      <div className="container ac-hero-grid">
        <div className="ac-hero-text cn-hero-text">
          <span className="eyebrow ac-eyebrow">Consultancy</span>
          <h1 className="h-display ac-title">
            Datos, estrategia<br/>y aprendizaje<br/>
            <span className="accent">para organizaciones<br/>que necesitan mirar<br/>desde otro sitio.</span>
          </h1>
          <p className="ac-lede">
            <strong>Muchas organizaciones no necesitan más información.</strong>{" "}
            Necesitan mirar desde otro ángulo. Porque cuando cambia la mirada,
            cambian las prioridades, las preguntas y las decisiones.
          </p>
          <span className="ac-rule"/>
        </div>
        <CnHeroPhoto/>
      </div>
    </section>
  );
}

// --- Section heading (numbered, reutiliza estilo de Academic) ---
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

// --- 1. Servicios (4 al mismo nivel) ---
function ServiceCard({ num, icon, title, tag, desc, items }) {
  return (
    <article className="cn-service">
      <div className="cn-service-head">
        <span className="cn-service-num">{num}</span>
        <span className="cn-service-ic">{icon}</span>
      </div>
      <h3 className="cn-service-title">{title}</h3>
      <p className="cn-service-tag">{tag}</p>
      <p className="cn-service-desc">{desc}</p>
      <ul className="cn-service-list">
        {items.map((it,i) => <li key={i}>{it}</li>)}
      </ul>
    </article>
  );
}

function ServicesSection() {
  return (
    <section id="servicios" className="container ac-section">
      <SectionHead
        n="1" title="Áreas de consultoría"
        lede="Cuatro líneas de trabajo al mismo nivel. Se combinan según el reto: a veces empezamos por los datos, a veces por la propuesta de valor."
      />
      <div className="cn-services">
        <ServiceCard
          num="01"
          icon={I.dashboard}
          title="Datificación"
          tag="De la actividad real a sistemas que ayudan a decidir."
          desc="Convertir actividad, procesos y comportamiento en sistemas que ayuden a decidir mejor — datos que se traducen en criterio operativo."
          items={[
            "Diagnóstico de datos y procesos",
            "Métricas y modelo de decisión",
            "Dashboards y visualización",
            "Cultura data-driven",
          ]}
        />
        <ServiceCard
          num="02"
          icon={I.decisions}
          title="Estrategia digital"
          tag="Presencia, posicionamiento y dirección."
          desc="Definir presencia, posicionamiento y dirección en un entorno digital cada vez más condicionado por plataformas e IA."
          items={[
            "Diagnóstico y visión digital",
            "Posicionamiento y narrativa",
            "Roadmap y prioridades",
            "Modelo operativo digital",
          ]}
        />
        <ServiceCard
          num="03"
          icon={I.cap}
          title="Learning Systems"
          tag="Capacidades nuevas, más rápido, dentro de la organización."
          desc="Diseñar sistemas de aprendizaje capaces de desarrollar capacidades más rápido dentro de la organización."
          items={[
            "Mapas de capacidades",
            "Rutas de aprendizaje aplicadas",
            "Programas in-company",
            "IA en el flujo de trabajo",
          ]}
        />
        <ServiceCard
          num="04"
          icon={I.target}
          title="Value Proposition"
          tag="Valor claro, mensaje coherente, diferencia visible."
          desc="Clarificar valor, segmentar mejor y construir una comunicación más coherente y diferencial frente al mercado."
          items={[
            "Análisis de propuesta de valor",
            "Segmentación y posicionamiento",
            "Mensajes y narrativa",
            "Pruebas con mercado",
          ]}
        />
      </div>

      <div className="ac-vip-legend">
        <span className="ac-vip-dot"/>
        <span><strong>Los cuatro se combinan.</strong> El encargo manda — no hay paquetes cerrados; hay un sistema y un calendario realista.</span>
      </div>

      <ClientsStrip/>
    </section>
  );
}

// --- Empresas (nivel 3, solo nombres) ---
function ClientsStrip() {
  const clients = [
    "Bacardi",
    "Schweppes",
    "Pernod Ricard",
    "Henkel",
    "La Balear",
    "Moritz",
    "Jazz",
  ];
  return (
    <div className="cn-clients-strip" aria-label="Empresas con las que he trabajado">
      <h3 className="cn-clients-strip-label">Empresas con las que he trabajado</h3>
      <ul className="cn-clients-strip-list">
        {clients.map(name => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

// --- Ilustraciones de los 3 pasos (Leer / Mapear / Activar) ---
function StepIllustration({ kind }) {
  if (kind === "leer") {
    // OBSERVAR: documento / capas de texto siendo "leídas" + ojo / línea de scan
    return (
      <svg className="cn-step-illu" viewBox="0 0 300 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="0" y="0" width="300" height="160" fill="var(--bg)"/>
        {/* documento */}
        <g transform="translate(60,28)">
          <rect x="0" y="0" width="140" height="104" fill="#FAFAF8" stroke="rgba(11,29,58,.35)" strokeWidth="0.9"/>
          <g stroke="rgba(11,29,58,.35)" strokeWidth="0.9">
            <line x1="12" y1="18" x2="100" y2="18"/>
            <line x1="12" y1="30" x2="122" y2="30"/>
            <line x1="12" y1="42" x2="88"  y2="42"/>
            <line x1="12" y1="58" x2="118" y2="58"/>
            <line x1="12" y1="70" x2="96"  y2="70"/>
            <line x1="12" y1="82" x2="110" y2="82"/>
          </g>
          {/* línea destacada en amarillo */}
          <rect x="10" y="54" width="122" height="10" fill="#FFC72C" opacity=".35"/>
          <line x1="12" y1="58" x2="118" y2="58" stroke="#0B1D3A" strokeWidth="1.1"/>
        </g>
        {/* ojo / lente */}
        <g transform="translate(218,86)" fill="none" stroke="#0B1D3A" strokeWidth="1.4">
          <circle cx="0" cy="0" r="18"/>
          <circle cx="0" cy="0" r="6" fill="#FFC72C" stroke="none"/>
          <line x1="14" y1="14" x2="30" y2="30" strokeLinecap="round"/>
        </g>
      </svg>
    );
  }
  if (kind === "mapear") {
    // PATRONES: nube de nodos → nodos organizados en sistema
    return (
      <svg className="cn-step-illu" viewBox="0 0 300 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="0" y="0" width="300" height="160" fill="var(--bg)"/>
        {/* izquierda: nube desordenada */}
        <g fill="rgba(11,29,58,.55)">
          {[
            [22,40],[44,30],[66,52],[30,72],[55,88],[78,72],
            [18,110],[42,120],[68,108],[88,90],[28,55],[60,35],
          ].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r="2"/>))}
        </g>
        {/* flecha de transformación */}
        <g stroke="#0B1D3A" strokeWidth="1.4" fill="none">
          <line x1="118" y1="80" x2="168" y2="80" strokeLinecap="round"/>
          <path d="M162 74 L172 80 L162 86" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        {/* derecha: red estructurada (grid 3×3) */}
        <g transform="translate(190,30)">
          <g stroke="rgba(11,29,58,.45)" strokeWidth="0.8" fill="none">
            <line x1="10" y1="15" x2="90" y2="15"/>
            <line x1="10" y1="50" x2="90" y2="50"/>
            <line x1="10" y1="85" x2="90" y2="85"/>
            <line x1="10" y1="15" x2="10" y2="85"/>
            <line x1="50" y1="15" x2="50" y2="85"/>
            <line x1="90" y1="15" x2="90" y2="85"/>
            <line x1="10" y1="15" x2="90" y2="85"/>
            <line x1="90" y1="15" x2="10" y2="85"/>
          </g>
          <g fill="#0B1D3A">
            {[[10,15],[50,15],[90,15],[10,50],[90,50],[10,85],[50,85],[90,85]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r="3"/>
            ))}
          </g>
          {/* nodo central destacado */}
          <circle cx="50" cy="50" r="6" fill="#FFC72C"/>
          <circle cx="50" cy="50" r="11" fill="none" stroke="#FFC72C" strokeWidth="0.9" opacity=".6"/>
        </g>
      </svg>
    );
  }
  if (kind === "activar") {
    // EJECUCIÓN: serie de checkboxes + flecha lanzando hacia diana
    return (
      <svg className="cn-step-illu" viewBox="0 0 300 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="0" y="0" width="300" height="160" fill="var(--bg)"/>
        {/* lista de pasos cumplidos */}
        <g transform="translate(30,28)">
          {[0,1,2,3].map(i => {
            const y = i*22;
            const done = i < 3;
            return (
              <g key={i} transform={`translate(0,${y})`}>
                <rect x="0" y="0" width="14" height="14" fill={done?"#FFC72C":"#FAFAF8"} stroke="#0B1D3A" strokeWidth="1.1"/>
                {done && (
                  <path d="M3 8 L6 11 L11 4" fill="none" stroke="#0B1D3A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                )}
                <line x1="24" y1="7" x2={done ? 88 : 72} y2="7" stroke="rgba(11,29,58,.6)" strokeWidth="1.1"/>
              </g>
            );
          })}
        </g>
        {/* trayectoria + diana */}
        <g fill="none" stroke="#0B1D3A" strokeWidth="1.2">
          <path d="M150 110 Q 200 40 248 78" strokeDasharray="3 3"/>
          <path d="M242 74 L252 78 L246 86" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <g transform="translate(248,80)">
          <circle cx="0" cy="0" r="18" fill="none" stroke="#0B1D3A" strokeWidth="1.2"/>
          <circle cx="0" cy="0" r="11" fill="none" stroke="#0B1D3A" strokeWidth="1.2"/>
          <circle cx="0" cy="0" r="5"  fill="#FFC72C"/>
        </g>
      </svg>
    );
  }
  return null;
}

// --- Cómo trabajo ---
function ApproachSection() {
  return (
    <section id="approach" className="container ac-section cn-approach">
      <SectionHead
        n="2" title="Cómo trabajo"
        lede="Un mismo método para los cuatro servicios — leer la situación, mapear lo que importa, activar la decisión."
      />
      <div className="cn-approach-grid">
        <div className="cn-step">
          <StepIllustration kind="leer"/>
          <span className="cn-step-num">01</span>
          <span className="cn-step-eyebrow">Leer</span>
          <h3 className="cn-step-title">Entender el contexto real</h3>
          <p className="cn-step-desc">
            Conversaciones, datos y observación directa. Antes de proponer
            nada, entender la organización, el negocio y las tensiones que
            la atraviesan.
          </p>
          <span className="cn-step-arrow" aria-hidden="true">{I.arrow}</span>
        </div>
        <div className="cn-step">
          <StepIllustration kind="mapear"/>
          <span className="cn-step-num">02</span>
          <span className="cn-step-eyebrow">Mapear</span>
          <h3 className="cn-step-title">Convertir la complejidad en patrones</h3>
          <p className="cn-step-desc">
            Reducir el ruido. Identificar las pocas decisiones que mueven
            el sistema y los marcos para abordarlas con criterio compartido.
          </p>
          <span className="cn-step-arrow" aria-hidden="true">{I.arrow}</span>
        </div>
        <div className="cn-step">
          <StepIllustration kind="activar"/>
          <span className="cn-step-num">03</span>
          <span className="cn-step-eyebrow">Activar</span>
          <h3 className="cn-step-title">Tomar decisiones y ejecutar</h3>
          <p className="cn-step-desc">
            Llevar las recomendaciones a la acción: equipos, calendario y
            seguimiento. La consultoría no termina en el documento —
            empieza ahí.
          </p>
        </div>
      </div>
    </section>
  );
}

// --- 3. Formatos ---
function FormatsSection() {
  const check = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4 4 10-10" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  return (
    <section className="cn-formats-wrap">
      <div className="container ac-section">
        <SectionHead
          n="3" title="Formatos"
          lede="Tres maneras de empezar a trabajar juntos, según la urgencia y la profundidad del reto."
        />
        <div className="cn-formats-grid">
          <article className="cn-format">
            <div className="cn-format-head">
              <h3 className="cn-format-name">Sesión one-off</h3>
              <span className="cn-format-time">2–4 h</span>
            </div>
            <p className="cn-format-lede">
              Una decisión concreta sobre la mesa. Te ayudo a verla con
              perspectiva externa y salir con un plan accionable.
            </p>
            <ul className="cn-format-list">
              <li>{check}<span>Sesión de trabajo en vivo</span></li>
              <li>{check}<span>Notas y recomendaciones</span></li>
              <li>{check}<span>1 follow-up por escrito</span></li>
            </ul>
            <div className="cn-format-foot">
              <span className="cn-format-for">Para · CEO · CDO · directivos</span>
              <a href="#contacto" className="theme-cta" aria-label="Reservar sesión one-off">{I.arrow}</a>
            </div>
          </article>

          <article className="cn-format is-highlight">
            <div className="cn-format-head">
              <h3 className="cn-format-name">Sprint estratégico</h3>
              <span className="cn-format-time">4–8 semanas</span>
            </div>
            <p className="cn-format-lede">
              Inmersión intensiva en un reto: estrategia digital, mapa de
              IA o cultura de datos. Salida con hoja de ruta y prioridades.
            </p>
            <ul className="cn-format-list">
              <li>{check}<span>Diagnóstico y entrevistas</span></li>
              <li>{check}<span>Workshops con el equipo</span></li>
              <li>{check}<span>Hoja de ruta y KPIs</span></li>
              <li>{check}<span>Presentación a comité</span></li>
            </ul>
            <div className="cn-format-foot">
              <span className="cn-format-for">Para · comités · proyectos clave</span>
              <a href="#contacto" className="theme-cta" aria-label="Empezar sprint estratégico">{I.arrow}</a>
            </div>
          </article>

          <article className="cn-format">
            <div className="cn-format-head">
              <h3 className="cn-format-name">Advisory continuo</h3>
              <span className="cn-format-time">6–12 meses</span>
            </div>
            <p className="cn-format-lede">
              Sparring regular con dirección. Estoy disponible en los
              momentos clave del año — pocas reuniones, alto impacto.
            </p>
            <ul className="cn-format-list">
              <li>{check}<span>Sesiones mensuales fijas</span></li>
              <li>{check}<span>Acceso a juntas y comités</span></li>
              <li>{check}<span>Disponibilidad puntual</span></li>
              <li>{check}<span>Revisión trimestral</span></li>
            </ul>
            <div className="cn-format-foot">
              <span className="cn-format-for">Para · CEO · advisory board</span>
              <a href="#contacto" className="theme-cta" aria-label="Solicitar advisory continuo">{I.arrow}</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

// --- CTA final ---
function FinalCta() {
  return (
    <section id="contacto" className="cn-cta-wrap">
      <div className="container cn-cta">
        <div className="cn-cta-left">
          <span className="cn-cta-eyebrow">
            <span className="dot"/>Disponible · 2 plazas este trimestre
          </span>
          <h2 className="cn-cta-title">
            ¿Una decisión<br/>sobre la mesa? <em>Hablemos.</em>
          </h2>
          <p className="cn-cta-lede">
            Cuéntame el contexto en un par de párrafos y vemos si tiene
            sentido trabajar juntos. Respuesta personal en 48 h.
          </p>
          <div className="cn-cta-actions">
            <a href="mailto:hola@titonet.com" className="btn-primary">
              Escríbeme {I.arrow}
            </a>
            <a href="#" className="arrow-link light">Agenda una llamada de 20 min {I.arrow}</a>
          </div>
        </div>
        <div className="cn-cta-mini">
          <div className="cn-cta-mini-item">
            <span className="l">Tamaño</span>
            <span className="v">PYME · gran cuenta · scale-up</span>
          </div>
          <div className="cn-cta-mini-item">
            <span className="l">Idiomas</span>
            <span className="v">Español · Català · English</span>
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
      <CnBreadcrumbs/>
      <main id="main">
        <ConsultingHero/>
        <ServicesSection/>
        <ApproachSection/>
        <FormatsSection/>
        <FinalCta/>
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
