# TITONET — Mapa de arquitectura

Mapa estructural del sitio (qué archivo es qué). Para el sistema visual (color, tipo, componentes, iconos) → **`DESIGN_SYSTEM.md`**.

> **Para Claude:** abre este doc para localizar archivos antes de editar una página. Suele bastar con esto + el `.jsx`/`.css` de la página concreta. No releas `styles.css` entero (3.700 líneas) salvo que cambies un patrón global.

---

## 1. Cómo se monta una página

Cada página = un `.html` (shell) + un `.jsx` (su contenido, monta en `#root`). Todas comparten `styles.css`, `icons.jsx`, `components.jsx`, `tweaks-panel.jsx`.

**Orden de carga de scripts** (idéntico en todos los HTML, no cambiar):
```html
<script type="text/babel" src="tweaks-panel.jsx"></script>
<script type="text/babel" src="icons.jsx"></script>      <!-- define window.I -->
<script type="text/babel" src="components.jsx"></script>  <!-- componentes compartidos en window -->
<script type="text/babel" src="<pagina>.jsx"></script>   <!-- monta en #root -->
```
**CSS:** `styles.css` siempre primero; el CSS por página (si existe) se carga después en el `<head>`.

Cada `*.jsx` se transpila en su propio scope. Lo que se comparte se exporta a `window` al final del archivo (`Object.assign(window, {...})`); `icons.jsx` expone `window.I`.

**Fuentes** (mismo `<link>` de Google Fonts en todos los HTML): Inter, Merriweather, JetBrains Mono activas; DM Sans / Manrope / Work Sans / IBM Plex Sans / Source Serif 4 / Lora cargadas para experimentar vía Tweaks.

---

## 2. Tabla de páginas (estado real)

| Página | HTML | JSX de página | CSS extra | Qué es |
|---|---|---|---|---|
| **Home pública** | `index.html` | `app.jsx` | — | Landing del visitante anónimo. Hero + Perfil ABC + Temas + preview personalizado + artículos. Lleva el panel de **Tweaks** (paleta, acento, tipografías). |
| **Home logeada** | `Home.html` | `home.jsx` | `home.css` | Home del usuario **autenticado**: header con avatar + notificaciones, toolbar de intereses, saludo y recomendados (artículos/cursos/libros). Define iconos locales `Ic`. |
| Perfil ABC | `PerfilABC.html` | `perfilabc.jsx` | `perfilabc.css` | Las tres áreas A/B/C en detalle. |
| Académico | `Academic.html` | `academic.jsx` | — *(en `styles.css`)* | Faceta académica/formación. |
| Business | `Business.html` | `business.jsx` | — *(en `styles.css`)* | Faceta empresa/consultoría comercial. |
| Consultoría | `Consulting.html` | `consulting.jsx` | `consulting.css` | Servicio de consultoría. |
| Artículos (índice) | `Articles.html` | `articles.jsx` | — | Listado/archivo de artículos. |
| Artículo (detalle) | `Article.html` | `article.jsx` | — | Plantilla de un artículo. |
| Libros (índice) | `Books.html` | `books.jsx` | `books.css` | Estantería de libros. |
| Libro (detalle) | `Book.html` | `book.jsx` | `books.css` + `book.css` | Ficha de un libro (hereda estilos de `books.css`). |
| Temas | `Temas.html` | `temas.jsx` | `temas.css` | Mapa de temas/territorios. |
| Cursos in-company | `Cursos.html` | `cursos.jsx` | `cursos.css` | Formación in-company. |
| Conferencia | `Conference.html` | `conference.jsx` | `conference.css` | Página de conferencias/charlas. |
| Entrevistas | `Entrevistas.html` | `entrevistas.jsx` | `entrevistas.css` | Entrevistas/apariciones. |
| Acceso | `Acceso.html` | `acceso.jsx` | — | Login + alta de cuenta. |
| **Legal** ×3 | `AvisoLegal.html` · `Privacidad.html` · `Cookies.html` | `legal.jsx` (compartido) | `legal.css` | Una sola plantilla sirve las 3 (ver §3). |

### Recursos compartidos (no son páginas)
| Archivo | Rol |
|---|---|
| `styles.css` | Tokens (`:root`) + casi todos los estilos globales y de Académico/Business. ~3.700 líneas. |
| `components.jsx` | Componentes compartidos (→ §4). |
| `icons.jsx` | Set de iconos `window.I` (→ `DESIGN_SYSTEM.md` §6). |
| `tweaks-panel.jsx` | Shell del panel de Tweaks (`<TweaksPanel>`, `useTweaks`, controles). Solo lo usa `app.jsx` hoy. |
| `brand/` | Imágenes reales (logos, retratos, portadas de libro, etc.). |

### ⚑ Archivos a verificar antes de tocar (no borrar sin confirmar)
- **`index-print.html`** — versión **print/PDF estática de la home** (canvas fijo 1280px, oculta el chrome interactivo). No tiene JSX de página propio; usa `styles.css` + estilos inline. Probablemente generado para exportar a PDF. Confirmar si sigue vivo antes de depender de él o eliminarlo.

---

## 3. `legal.jsx` — plantilla legal compartida

Un único `legal.jsx` renderiza las 3 páginas legales; **elige el documento por el nombre de archivo** (`AvisoLegal.html` / `Privacidad.html` / `Cookies.html`). Incluye scroll-spy de secciones y reutiliza `<Header/>`/`<Footer/>`/`<CookieBanner/>`.

- Datos de identidad arriba del archivo: `SITE`, `TITULAR`, `EMAIL`, `UPDATED`.
- Lo pendiente de rellenar se marca con `<Todo>[…]</Todo>` (clase `.lp-todo`).
- Para editar el texto de una de las 3, busca su entrada en `DOC_INDEX` dentro de `legal.jsx`.

---

## 4. Componentes en `components.jsx`

### Exportados a `window` (reutilizables desde cualquier página)
`Header` · `Hero` · `PerfilABC` · `CoreTemas` · `Articulos` · `ArticleCard` · `ArticleThumb` · `Newsletter` · `Footer` · `CookieBanner` · `ThemeToggle` · `ThemeIconToggle` · `useScrolledHeader` · `LoginGate` · `PersonalizedPreview`

Detalle de uso y props → **`DESIGN_SYSTEM.md` §5**.

### Helpers internos (definidos en `components.jsx` pero **NO** en `window`)
`LangSwitch` · `NavDropdown` · `NetworkBg` · `DotsGrid` · `ABCOverview` · `AreaCard`
→ solo viven dentro de las secciones de la home (Header, Hero, PerfilABC). Para usarlos en otra página habría que exportarlos también a `window`.

### Iconos locales por página
Algunas páginas declaran iconos propios además de `window.I` (p. ej. `home.jsx` define `Ic` con `bell`, `bookmark`, `heart`, `history`…). Antes de añadir un icono, mira si ya existe en `window.I` o en el set local de la página.

---

## 5. Estado / persistencia (localStorage)
- `tn-cookies` — consentimiento RGPD (`<CookieBanner/>`).
- `titonet-theme` — `light`/`dark` (script inline en cada `<head>` + `<ThemeToggle/>`).
- Tweaks de `app.jsx` — persistidos por `useTweaks` (paleta, acento, fuentes).
