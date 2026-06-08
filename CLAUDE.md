# Proyecto: titonet.com

Sitio editorial multipágina (React vía Babel inline) de Fernando de la Rosa (@titonet).

## ⚡ Antes de empezar
Lee, en este orden:
1. **`CONTENT_MAP.md`** — qué archivo es qué página (tabla completa), orden de carga, componentes compartidos, archivos a verificar.
2. **`DESIGN_SYSTEM.md`** — sistema visual: color, tipografía, layout, componentes, iconos, convenciones.

Con esos dos + el `.jsx`/`.css` de la página concreta basta. **No releas `styles.css` entero** (~3.700 líneas) salvo que cambies un patrón global.

## Reglas clave (resumen — el detalle está en los docs)
- Copy en **español (España)**, editorial, sin relleno.
- Color: arena `--bg` + navy `--ink`; **amarillo `--insight` solo para activación**. Usa aliases/tokens, no hex sueltos.
- Tipografía: serif (Merriweather) para titulares/títulos de card; sans (Inter) para todo lo demás; mono (JetBrains) para captions/datos.
- Sin border-radius en cards/botones; hairlines `1px solid var(--rule)`.
- Reutiliza componentes e iconos (`{I.nombre}`); no dibujes SVG de iconografía a mano ni dupliques header/footer.
- HTML canónico (cierra todo, comillas dobles). Página nueva → clona un `.html`, cambia `<title>` y el último `<script src>` (ver `CONTENT_MAP.md` §1).
