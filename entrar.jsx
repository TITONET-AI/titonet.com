// ===== Entrar — Acceso / Crear cuenta =====
// Pantalla de autenticación. Dos modos (crear cuenta / iniciar sesión),
// SSO con Google o email (con opción de enlace mágico). Al completar guarda
// la sesión en localStorage("titonet-auth") y redirige a la home logeada.

const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor } = window;

const AUTH_KEY = "titonet-auth";
const HOME_URL = "Home.html";

function saveAuthAndGo({ name, lastName = "", email }) {
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ name, lastName, email, ts: Date.now() }));
  } catch (e) { /* noop */ }
  window.location.href = HOME_URL;
}

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

// --- Glifo oficial de Google (botón SSO) ---
function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h5.9a5.05 5.05 0 0 1-2.19 3.31v2.75h3.54c2.07-1.91 3.25-4.72 3.25-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.54-2.75c-.98.66-2.23 1.05-3.74 1.05-2.87 0-5.3-1.94-6.17-4.55H2.18v2.84A11 11 0 0 0 12 23z"/>
      <path fill="#FBBC05" d="M5.83 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.65-2.84z"/>
      <path fill="#EA4335" d="M12 4.75c1.62 0 3.07.56 4.21 1.65l3.14-3.14C17.45 1.46 14.96.5 12 .5A11 11 0 0 0 2.18 7.07l3.65 2.84C6.7 6.69 9.13 4.75 12 4.75z"/>
    </svg>
  );
}

const EyeIcon = ({ off }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {off
      ? <><path d="M3 3l18 18"/><path d="M10.6 6.2A9.7 9.7 0 0 1 12 6c5 0 9 6 9 6a16 16 0 0 1-2.9 3.4M6.1 6.1C3.7 7.6 2 12 2 12s2.5 4.4 6.7 5.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></>
      : <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></>}
  </svg>
);

// ===== Campos =====
function Field({ id, label, type = "text", value, onChange, placeholder, autoComplete, error, children }) {
  return (
    <div className="en-field">
      {children
        ? <div className="en-field-row"><label className="en-label" htmlFor={id}>{label}</label>{children}</div>
        : <label className="en-label" htmlFor={id}>{label}</label>}
      <div className="en-input-wrap">
        <input
          id={id}
          type={type}
          className={`en-input ${error ? "has-error" : ""}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
        />
      </div>
      {error ? <span className="en-error">{error}</span> : null}
    </div>
  );
}

function PasswordField({ id, label, value, onChange, autoComplete, error, extra }) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="en-field">
      <div className="en-field-row">
        <label className="en-label" htmlFor={id}>{label}</label>
        {extra}
      </div>
      <div className="en-input-wrap">
        <input
          id={id}
          type={show ? "text" : "password"}
          className={`en-input with-toggle ${error ? "has-error" : ""}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          aria-invalid={!!error}
        />
        <button
          type="button"
          className="en-reveal"
          aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
          onClick={() => setShow(s => !s)}
        >
          <EyeIcon off={show}/>
        </button>
      </div>
      {error ? <span className="en-error">{error}</span> : null}
    </div>
  );
}

// ===== Panel editorial (navy) =====
const ASIDE = {
  crear: {
    h: <>Crea tu <em>Titonet</em>.</>,
    lede: "Registrarte es gratis. A partir de ahí, el site deja de ser una web genérica y empieza a hablarte a ti.",
  },
  entrar: {
    h: <>Bienvenido de <em>vuelta</em>.</>,
    lede: "Tu feed, tus temas y todo lo que has guardado, justo donde lo dejaste.",
  },
};

function Aside({ mode }) {
  const a = ASIDE[mode] || ASIDE.crear;
  const benefits = [
    "Feed personalizado por los temas que sigues",
    "Guarda artículos, cursos y libros",
    "Avisos cuando publico sobre lo tuyo",
  ];
  return (
    <aside className="en-aside">
      <div className="en-aside-bg" aria-hidden="true"/>
      <div className="en-aside-glow" aria-hidden="true"/>

      <div className="en-aside-top">
        <span className="en-aside-wordmark"><a href="index.html">TITONET</a></span>
      </div>

      <div className="en-aside-body">
        <span className="en-aside-eyebrow">Observar · Conectar · Compartir</span>
        <h2 className="en-aside-h">{a.h}</h2>
        <p className="en-aside-lede">{a.lede}</p>
        <ul className="en-aside-list">
          {benefits.map((b, i) => (
            <li key={i}>
              <span className="en-check" aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <blockquote className="en-aside-quote">
        <p>Sin saber un poco quién eres, no puedo darte algo mejor que otra web genérica más. Tú eliges cuánto te acercas.</p>
        <footer className="en-aside-author">— Fernando <span className="h">(@titonet)</span></footer>
      </blockquote>
    </aside>
  );
}

// ===== Tweaks =====
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "defaultMode": "crear",
  "formSide": "derecha",
  "accent": "#E5B016"
}/*EDITMODE-END*/;

// ===== App =====
function App() {
  const t = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    document.documentElement.style.setProperty("--amber-2", t.accent);
  }, [t.accent]);

  // Modo inicial: hash > tweak
  const initialMode = (() => {
    const h = (window.location.hash || "").replace("#", "");
    if (h === "crear" || h === "entrar") return h;
    return t.defaultMode === "entrar" ? "entrar" : "crear";
  })();

  const [mode, setMode] = React.useState(initialMode);
  const [magic, setMagic] = React.useState(false);   // enlace mágico (sin contraseña)
  const [loading, setLoading] = React.useState(null); // 'google' | 'email' | null
  const [sent, setSent] = React.useState(false);

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [pass, setPass] = React.useState("");
  const [errors, setErrors] = React.useState({});

  const isCrear = mode === "crear";

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setMagic(false);
    try { history.replaceState(null, "", "#" + m); } catch (e) {}
  };

  const onGoogle = () => {
    if (loading) return;
    setLoading("google");
    setTimeout(() => {
      saveAuthAndGo({ name: "Toni", lastName: "García", email: "toni@gmail.com" });
    }, 900);
  };

  const validate = () => {
    const e = {};
    if (isCrear && !name.trim()) e.name = "Dinos cómo te llamas.";
    if (!email.trim()) e.email = "Necesitamos tu email.";
    else if (!isEmail(email)) e.email = "Ese email no tiene buena pinta.";
    if (!magic && !pass) e.pass = isCrear ? "Elige una contraseña." : "Escribe tu contraseña.";
    else if (!magic && isCrear && pass.length < 8) e.pass = "Mínimo 8 caracteres.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (loading) return;
    if (!validate()) return;
    setLoading("email");
    setTimeout(() => {
      if (magic) {
        setLoading(null);
        setSent(true);
        return;
      }
      const parts = name.trim().split(/\s+/);
      saveAuthAndGo({
        name: isCrear ? (parts[0] || "Tú") : "Toni",
        lastName: isCrear ? parts.slice(1).join(" ") : "García",
        email: email.trim(),
      });
    }, 900);
  };

  const set = (setter, key) => (v) => {
    setter(v);
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  const panel = (
    <TweaksPanel title="Tweaks" defaultPosition={{ right: 24, bottom: 24 }}>
      <TweakSection label="Modo inicial">
        <TweakRadio
          value={t.defaultMode}
          onChange={v => t.setTweak("defaultMode", v)}
          options={[{ value: "crear", label: "Crear cuenta" }, { value: "entrar", label: "Iniciar sesión" }]}
        />
      </TweakSection>
      <TweakSection label="Lado del formulario">
        <TweakRadio
          value={t.formSide}
          onChange={v => t.setTweak("formSide", v)}
          options={[{ value: "derecha", label: "Derecha" }, { value: "izquierda", label: "Izquierda" }]}
        />
      </TweakSection>
      <TweakSection label="Acento">
        <TweakColor
          value={t.accent}
          onChange={v => t.setTweak("accent", v)}
          options={["#E5B016", "#FFC72C", "#2F5FA7", "#0B1D3A"]}
        />
      </TweakSection>
    </TweaksPanel>
  );

  // --- Estado de confirmación (enlace mágico enviado) ---
  if (sent) {
    return (
      <React.Fragment>
      <Shell formSide={t.formSide} mode={mode}>
        <div className="en-form-wrap en-confirm">
          <div className="en-confirm-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14"/>
              <path d="M3 7l9 6 9-6"/>
            </svg>
          </div>
          <h2 className="en-confirm-title">Revisa tu correo</h2>
          <p className="en-confirm-text">
            Te hemos enviado un enlace de acceso a<br/>
            <span className="en-confirm-mail">{email.trim()}</span>
          </p>
          <p className="en-confirm-text">Ábrelo desde este dispositivo y entrarás sin contraseña.</p>
          <div className="en-confirm-actions">
            <button
              className="btn-primary en-submit"
              onClick={() => {
                const parts = name.trim().split(/\s+/);
                saveAuthAndGo({ name: parts[0] || "Tú", lastName: parts.slice(1).join(" "), email: email.trim() });
              }}
            >
              Simular clic en el enlace {I.arrow}
            </button>
            <button className="en-link" onClick={() => { setSent(false); setMagic(false); }}>
              Volver
            </button>
          </div>
        </div>
      </Shell>
      {panel}
      </React.Fragment>
    );
  }

  return (
    <React.Fragment>
    <Shell formSide={t.formSide} mode={mode}>
      <div className="en-form-wrap">
        <div className="en-seg" role="tablist" aria-label="Crear cuenta o iniciar sesión">
          <button role="tab" aria-selected={isCrear} className={isCrear ? "is-on" : ""} onClick={() => switchMode("crear")}>
            Crear cuenta
          </button>
          <button role="tab" aria-selected={!isCrear} className={!isCrear ? "is-on" : ""} onClick={() => switchMode("entrar")}>
            Iniciar sesión
          </button>
        </div>

        <div className="en-head">
          <h1 className="en-title">{isCrear ? "Crea tu cuenta gratis" : "Entra en tu cuenta"}</h1>
          <p className="en-sub">
            {isCrear
              ? "Gratis para siempre. Sin trucos ni upsell escondido."
              : "Nos alegra verte de nuevo por aquí."}
          </p>
        </div>

        <button className="en-sso" onClick={onGoogle} disabled={!!loading}>
          {loading === "google" ? <span className="en-spin"/> : <GoogleG/>}
          {loading === "google" ? "Conectando…" : (isCrear ? "Registrarse con Google" : "Continuar con Google")}
        </button>

        <div className="en-divider"><span>o con tu email</span></div>

        <form onSubmit={onSubmit} noValidate>
          {isCrear ? (
            <Field
              id="en-name" label="Nombre" value={name} onChange={set(setName, "name")}
              placeholder="Tu nombre" autoComplete="name" error={errors.name}
            />
          ) : null}

          <Field
            id="en-email" label="Email" type="email" value={email} onChange={set(setEmail, "email")}
            placeholder="tucorreo@ejemplo.com" autoComplete="email" error={errors.email}
          />

          {!magic ? (
            <PasswordField
              id="en-pass" label="Contraseña" value={pass} onChange={set(setPass, "pass")}
              autoComplete={isCrear ? "new-password" : "current-password"} error={errors.pass}
              extra={!isCrear ? <button type="button" className="en-link" onClick={(e) => e.preventDefault()}>¿La olvidaste?</button> : null}
            />
          ) : null}

          <button type="submit" className="btn-primary en-submit" disabled={!!loading}>
            {loading === "email"
              ? <><span className="en-spin"/> Un momento…</>
              : <>{magic ? "Enviarme un enlace de acceso" : (isCrear ? "Crear cuenta" : "Entrar")} {I.arrow}</>}
          </button>

          {isCrear && !magic ? (
            <p className="en-consent">
              Al crear la cuenta aceptas el <a href="AvisoLegal.html">Aviso legal</a> y la <a href="Privacidad.html">Política de privacidad</a>.
            </p>
          ) : null}
        </form>

        <div className="en-alt">
          {magic
            ? <>¿Prefieres contraseña? <button className="en-link" onClick={() => setMagic(false)}>Usar contraseña</button></>
            : <>Sin contraseñas: <button className="en-link" onClick={() => { setMagic(true); setErrors(e => ({ ...e, pass: undefined })); }}>recibe un enlace por email</button></>}
        </div>
      </div>
    </Shell>
    {panel}
    </React.Fragment>
  );
}

// ===== Shell (estructura de 2 columnas + cromo mínimo) =====
function Shell({ formSide, mode, children }) {
  const asideFirst = formSide === "derecha"; // panel navy a la izquierda
  const aside = <Aside mode={mode}/>;
  const main = (
    <div className="en-main">
      <div className="en-main-top">
        <a href="index.html" className="brand" aria-label="TITONET — Volver al inicio">
          <img className="brand-logo" src="brand/titonet-horizontal.png" alt="TITONET"/>
        </a>
        <ThemeIconToggle/>
      </div>
      <div className="en-center">{children}</div>
      <nav className="en-foot" aria-label="Legal">
        <a href="AvisoLegal.html">Aviso legal</a>
        <span className="sep" aria-hidden="true">·</span>
        <a href="Privacidad.html">Privacidad</a>
        <span className="sep" aria-hidden="true">·</span>
        <a href="Cookies.html">Cookies</a>
        <span className="sep" aria-hidden="true">·</span>
        <a href="Acceso.html">Los tres niveles</a>
      </nav>
    </div>
  );
  return (
    <div className="en-page" style={asideFirst ? null : { gridTemplateColumns: "1fr 1.04fr" }}>
      {asideFirst ? <>{aside}{main}</> : <>{main}{aside}</>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
