# TITONET — Sistema visual

Sitio editorial de Fernando de la Rosa (@titonet). Tema: *Observar · Conectar · Compartir*. Estética editorial sobria: papel cálido, navy profundo, amarillo **solo como activación**.

> **Para Claude:** este doc es el sistema visual completo (color, tipo, layout, componentes, iconos). Para localizar archivos de una página → **`CONTENT_MAP.md`**. Con estos dos + el `.jsx`/`.css` de la página concreta basta; no releas `styles.css` entero salvo que cambies un patrón global.

---

## 1. Color — tokens en `:root` (`styles.css`)

### Paleta oficial
| Token | Hex | Rol |
|---|---|---|
| `--azul-marino` | `#0B1D3A` | Estructura / profundidad (navy base) |
| `--azul-medio` | `#2F5FA7` | Conexión / sistema |
| `--azul-claro` | `#D6E4F2` | Apertura / claridad (fondos suaves) |
| `--gris-calido` | `#E5E7EB` | Soporte / neutralidad |
| `--arena` | `#F2EDE6` | Fondo editorial (page bg) |
| `--blanco-roto` | `#FAFAF8` | Luz / aire (papel, cards) |
| `--insight` | `#FFC72C` | **Activación / atención (amarillo)** |
| `--insight-2` | `#E5B016` | Hover / underline del amarillo |

### Aliases de uso (usa estos, no los hex)
| Alias | Valor | Uso |
|---|---|---|
| `--bg` | = arena | Fondo de página |
| `--bg-soft` | `#EAE3D6` | Bandas alternas |
| `--paper` | = blanco-roto | Cards, superficies |
| `--navy` / `--navy-2` / `--navy-3` | `#0B1D3A` / `#142D55` / = azul-medio | Bloques oscuros |
| `--ink` | = navy | Texto principal |
| `--ink-2` | `#3B4A63` | Texto secundario |
| `--muted` | `#7A8499` | Texto terciario / metadatos |
| `--rule` | `#D9D2C2` | Hairlines (1px) |
| `--rule-2` | = gris-cálido | Hairlines sobre claro |
| `--amber` / `--amber-2` | = insight / insight-2 | Activación / hover ámbar |
| `--ink-block` / `--ink-block-2` | = navy / navy-2 | Superficie oscura (se redefine en dark) |
| `--on-amber` | = navy | Texto/icono **sobre** ámbar (se redefine en dark) |
| `--on-ink` | crema | Texto principal **sobre** superficie oscura (unifica los antiguos `#F2EDE6`/`#EEE6D2`; se redefine en dark) |
| `--on-ink-2` | azul-grisáceo | Texto secundario sobre oscuro (antiguo `#C3CCDD`; se redefine en dark) |
| `--navy-rgb` | `11,29,58` | **Canal RGB** de navy para alphas que deben seguir el theme: `rgba(var(--navy-rgb),α)`. En dark flipa a crema. Úsalo para hairlines/tints, NO para sombras ni scrims de imagen (esos quedan fijos). |
| `--tint-hover` | `rgba(var(--navy-rgb),.04)` | Fondo de hover de chips/botones secundarios |
| `--shadow-card` | sombra | Sombra de hover de card (`.ac-course/.ac-talk/.ac-book`); se profundiza a negra en dark |

### Reglas de color
- **El amarillo (`--insight`) es solo activación**: CTA primario, badge "Nuevo", underline activo, dot de prueba social, el cuadro-flecha `.theme-cta`. Nunca como fondo de sección ni decoración amplia.
- Fondos: alterna `--bg` (arena) y `--bg-soft` para bandas. Cards sobre `--paper`. **Máximo 1-2 fondos por vista.**
- Bloques oscuros: fondo `--ink-block`, texto `#EEE6D2`/`#C3CCDD`, acentos en `--insight`.
- Iconos heredan color con `stroke: currentColor`.
- **Dark mode** existe (`[data-theme="dark"]`, script inline en cada `<head>` + `<ThemeToggle/>`, persiste en `localStorage("titonet-theme")`). `--ink-block*`, `--on-amber`, `--on-ink*` y `--navy-rgb` se redefinen ahí — no los hardcodees.
- **Texto sobre oscuro:** usa `--on-ink` (principal) y `--on-ink-2` (secundario), nunca cremas sueltas. `#fff` queda solo como énfasis (títulos sobre oscuro).
- **Alphas de navy:** escríbelas como `rgba(var(--navy-rgb),α)` (hairlines, tints de hover) para que flipen en dark. **Excepción intencional** — quedan en `rgba(11,29,58,α)` literal: sombras, scrims que oscurecen fotos, mockups de dispositivo (`.bz-*`, son capturas de app clara) y chapas de caption sobre foto.

---

## 2. Tipografía

| Var | Familia | Uso |
|---|---|---|
| `--serif` | Merriweather (Georgia fallback) | Editorial: titulares display, títulos de card, citas, letras A/B/C, números de sección. Peso 400, a menudo *italic* para acentos. |
| `--sans` | Inter (Helvetica Neue fallback) | Primaria: cuerpo, nav, labels, botones. |
| `--mono` | JetBrains Mono | Captions de foto, kbd, datos pequeños, sellos. |

Base body: `15px`, `line-height 1.5`, `font-feature-settings:"ss01","cv11"`.

### Clases de texto
- `.h-display` — serif 54px / lh 1.12 / `-0.01em`. `.accent` dentro → ámbar `--insight-2` italic.
- `.h-2` — sans 600, 32px. `.h-3` — sans 500, 20px.
- `.eyebrow` — sans 600, 12px, `letter-spacing .18em`, UPPERCASE. Variantes `.light` (sobre oscuro), `.muted`. Separador `.dot`.
- Títulos de card → serif 400 (`.article h3`, `.ac-course-title`, etc.).
- Labels/categorías → sans 700, 10-11px, `.16-.18em`, UPPERCASE; categoría en `--amber-2`.
- Escala académica: `.ac-section-title` serif 30px; `.ac-title` 48px.

---

## 3. Layout y espaciado

- `.container` — `max-width:1240px`, padding lateral `32px` (→20px ≤900, 16px ≤560).
- **Grids con `gap`** para todo grupo de hermanos. Cards en grids de 3-4 col (`repeat(n,1fr)`), `gap:20-24px`. Listas tabulares con `grid-template-columns` explícitas.
- **Hairlines** `1px solid var(--rule)` separan secciones y celdas; `border-left`/`border-right` entre celdas de grids tipo `.abc` y `.themes-grid`.
- Ritmo vertical académico: sección→sección `64px` (margin-top 32 + padding-top 56 con border-top); heading→contenido `24px`.
- Helpers: `.row .between .center .gap-12/24/32 .mt-8/16/24/32/48`.
- **Sin border-radius** en cards/botones (estética cuadrada editorial). Excepción: mockups de dispositivo.
- Responsive: breakpoint principal `720px` (colapsa grids a 1 col), `1180px` (compacta nav).

### Marco editorial de imagen (motivo recurrente)
Placeholders de foto = gradiente + grid SVG sutil + 4 esquinas (`.frame-corners`/`.photo-frame` con `span.tl/.tr/.bl/.br`) + etiqueta `.photo-type` (qué foto va) + caption mono `.photo-cap`. Sobre fondo oscuro las esquinas van en ámbar translúcido. Con imagen real: clase `.has-img` + `<img>` con `object-fit:cover`.

---

## 4. Botones y patrones de clase (CSS)

- **Botones:** `.btn-primary` (ámbar, texto navy — CTA principal) · `.btn-navy` / `.btn-news` / `.btn-sub` (navy, texto arena) · `.arrow-link` (link con underline ámbar + flecha; `.light` sobre oscuro).
- `.theme-cta` — cuadrito ámbar 24px con flecha; acento de "leer más" en cards.
- Badges: `.badge-new` (ámbar) · `.ac-vip` (navy/ámbar "VIP") · `.ac-featured`.
- Cards con hover: `transform:translateY(-2px)` + `border-color:var(--navy)` + sombra suave (`.ac-course`, `.ac-talk`, `.ac-book`).
- `.section-label` — fila eyebrow + arrow-link sobre hairline.

---

## 5. Componentes compartidos (`components.jsx`)

Reutilizables (exportados a `window`). **No dupliques header/footer.** Lista completa de exports e internos → `CONTENT_MAP.md` §4.

- **`<Header/>`** — sticky, gana `.scrolled` al hacer scroll. Logo (`brand/titonet-horizontal.png`), nav con dropdowns, switch de idioma ES/EN, buscador desplegable, "Iniciar sesión" + `.btn-sub` "Crear cuenta". Resalta el activo según la página actual.
- **`<Footer/>`** — grid 5 columnas (marca+misión+CC BY 4.0, Contenido, Sobre, Trabajar, Legal) + barra social (LinkedIn/X/YouTube).
- **`<CookieBanner/>`** — RGPD, persiste en `localStorage("tn-cookies")`.
- **Secciones de home:** `<Hero/>` · `<PerfilABC/>` · `<CoreTemas/>` · `<Articulos/>` (con `<ArticleCard/>`) · `<PersonalizedPreview/>` · `<Newsletter/>`.
- **`<ArticleThumb kind/>`** — placeholder de foto editorial. `kind`: `cotidiana` | `arqueologia` (oscuro) | `ciudad` | `mediterraneo`.
- **`<LoginGate variant/>`** — muro de registro. `variant`: `inline` | `overlay` (sticky abajo con fade) | `modal`. Props: `title, eyebrow, primaryLabel/Href, secondaryLabel/Href, onDismiss, show`.
- **`<ThemeToggle/>`** / **`<ThemeIconToggle/>`** — light/dark (`localStorage("titonet-theme")`).
- **`useScrolledHeader()`** — hook que añade `.scrolled` al header.

> Helpers internos no exportados (`NetworkBg`, `DotsGrid`, `NavDropdown`, `LangSwitch`, `ABCOverview`, `AreaCard`): viven dentro de las secciones de home; para usarlos fuera, expórtalos a `window` primero.

---

## 6. Iconos (`icons.jsx` → `window.I`)

SVG `viewBox 24×24`, `strokeWidth 1.6`, `stroke="currentColor"`, `fill:none`, esquinas redondeadas. Lineales en navy; el amarillo solo activación. Úsalos como `{I.nombre}` en JSX. **No dibujes SVG nuevos a mano** para iconografía: usa los existentes o pide uno con la misma construcción.

Set completo (53 claves, verificadas):

- **Núcleo:** `eye` `share` `upload` `arrow`
- **Conceptuales:** `db` `brain` `book` `target` `systems` `decisions` `bulb` `impact` `culture`
- **Operativos:** `play` `dashboard` `article` `bookSingle` `pie` `mic` `framework` `template` `report`
- **Microdiagramas:** `relation` `flow` `ecosystem` `layers` `network` `sequence` `expansion` `synthesis`
- **Activación (ámbar):** `insight` `spark` `bolt`
- **Utilitarios:** `chart` `cap` `star` `chess` `bag` `globe` `search` `bars`
- **Newsletter:** `doc` `cal` `chat` `folder` `lock`
- **Creative Commons:** `cc` `by`
- **Social (glifos rellenos, sin reglas line-art):** `linkedin` `x` `yt`
- **Otros:** `telco` `car`

---

## 7. Convenciones al editar

- **Idioma:** todo el copy en español (España). Tono editorial, directo, **sin relleno**.
- **HTML canónico:** cierra todo elemento, comillas dobles en atributos, no auto-cerrar no-void.
- **Color:** usa aliases/tokens, nunca hex sueltos. Amarillo solo activación.
- **Tipo:** serif para titulares/títulos de card; sans para todo lo demás; mono para captions/datos.
- Estilos nuevos de una sola página → su `*.css` propio (cárgalo tras `styles.css`). Solo toca `styles.css` para patrones globales o Académico/Business (que viven ahí).
- Imágenes reales en `brand/`. Placeholders editoriales con etiqueta de qué va cuando no haya foto.
- Página nueva → ver `CONTENT_MAP.md` §1 (clona un `.html`, cambia `<title>` y el último `<script src>`, crea su `*.jsx` montando en `#root`, reutiliza `<Header/>`/`<Footer/>`/`<CookieBanner/>`).
