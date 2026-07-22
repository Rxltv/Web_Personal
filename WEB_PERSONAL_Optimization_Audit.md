# Auditoría de optimización — Web Personal

**Proyecto:** `~/Proyectos/Web_Personal`
**Fecha:** 2026-07-22
**Rama:** `audit/portfolio-optimization`
**Stack:** Astro 7 + Tailwind CSS 4 + TypeScript
**Despliegue previsto:** GitHub Pages (`https://rxltv.github.io/Web_Personal/`)

---

## 1. Resumen ejecutivo

El portafolio es un sitio estático de una sola página, sin frameworks de UI,
sin JavaScript runtime propio, y con una arquitectura limpia. Las principales
fortalezas son Zero JS en producción, tipado estricto, datos centralizados, y
buena semántica HTML. Los riesgos más graves están todos relacionados con el
despliegue en GitHub Pages: **ninguna ruta de asset funcionará** porque todas
son absolutas (`/images/...`) y no existe configuración `base`. Adicionalmente,
el JSON-LD de datos estructurados no se está procesando (se renderiza como
código fuente literal), lo que invalida el SEO estructurado. El sitio no está
listo para publicarse sin los cambios de configuración de ruta base.

---

## 2. Línea base medida

| Métrica | Valor | Comando | Observación |
|---|---|---|---|
| Errores `astro check` | 0 | `npm run check` | Sin errores ni warnings |
| Páginas generadas | 2 | `npm run build` | index + 404 |
| Tiempo de build | ~1.07 s | `npm run build` | Rápido |
| Peso total `dist/` | 1012 KB | `du -sh dist` | Domina el video WebM |
| Archivos en `dist/` | 14 | `find dist -type f \| wc -l` | Incluye assets estáticos |
| Archivos HTML | 2 | `find dist -name '*.html'` | index.html (16 KB), 404.html (4 KB) |
| Archivos CSS | 1 | `find dist -name '*.css'` | BaseLayout.nChxTB9A.css (~18 KB) |
| Archivos JS | 0 | `find dist -name '*.js'` | Zero JS en producción |
| Peso HTML (index) | 16 KB | `ls -lh dist/index.html` | Contenido completo |
| Peso CSS | ~18 KB | `wc -c dist/_astro/*.css` | Generado por Tailwind |
| Banner WebM | 821 KB | `ls -lh public/images/profile/banner.webm` | Activo más pesado |
| Avatar WebP | 76 KB | `ls -lh public/images/profile/perfil.webp` | Peso razonable |
| Logo TexDock WebP | 19 KB | `ls -lh public/images/projects/logo_texdock.webp` | Bien optimizado |
| OG Image PNG | 6 KB | `ls -lh public/images/og-image.png` | Bien |

---

## 3. Aspectos ya correctamente optimizados

- **Zero JS en producción:** no se genera ningún archivo JavaScript propio.
- **Sin frameworks de UI:** sin React, Vue, Svelte — solo Astro + Tailwind.
- **Sin fuentes externas:** usa `Inter / system-ui` — cero solicitudes de Google Fonts.
- **Sin trackers, iframes, reproductores externos:** sin dependencia de red.
- **Iconos SVG inline:** sin bibliotecas de iconos, sin solicitudes adicionales.
- **Un único H1:** estructura jerárquica correcta.
- **Alt text en avatar:** `alt="Avatar de Gateux"` descriptivo.
- **Skip-link presente:** aunque sin destino funcional (ver hallazgos).
- **Prefers-reduced-motion:** manejado globalmente con `!important` en animaciones/transiciones.
- **Imágenes con dimensiones explícitas:** avatar (192×192), proyecto/cert (600×600).
- **Lazy loading en imágenes de proyecto y certificado:** `loading="lazy"`.
- **Semántica HTML:** `main`, `aside`, `article`, `h1`-`h3`, `section`.
- **Datos centralizados:** `src/data/portfolio.ts` y `src/config/site.ts`.
- **JSON-LD schema.org tipo Person:** con sameAs a redes sociales.
- **Open Graph + Twitter Card:** meta tags completos.
- **Favicon SVG:** moderno y ligero (213 bytes).
- **Robots.txt:** permite todo el rastreo.
- **Modo oscuro global:** paleta coherente, sin flashes de luz.
- **Sin margin-top negativo ni superposiciones rotas:** después de la limpieza.
- **Banner decorativo correctamente marcado:** `aria-hidden="true"`, `muted`, `playsinline`.

---

## 4. Hallazgos prioritarios

| ID | Prio | Categoría | Hallazgo | Evidencia | Impacto | Recomendación | Archivos | Esfuerzo | Riesgo |
|---|---|---|---|---|---|---|---|---|---|
| P0-01 | P0 | GitHub Pages | Rutas absolutas (`/images/...`) no funcionarán bajo `/Web_Personal/` | `rg 'src="/\|href="/\|url\("/' src/` — todas las rutas de assets empiezan con `/` | El sitio se verá sin CSS, sin imágenes, sin favicon, sin video | Configurar `base: '/Web_Personal/'` en `astro.config.mjs` y usar `import.meta.env.BASE_URL` o rutas importadas | `astro.config.mjs`, `src/**/*.astro`, `src/config/site.ts`, `src/styles/global.css` | Medio | Alto (cambio de rutas) |
| P0-02 | P0 | SEO | JSON-LD no se procesa — se renderiza como código fuente | `dist/index.html` contiene `{JSON.stringify({...})}` literal en vez del JSON compilado | Schema.org inválido — motores de búsqueda no leerán datos estructurados | Usar una variable intermedia: `const jsonLd = JSON.stringify({...});` en frontmatter, luego `<script is:inline>{jsonLd}</script>` | `src/layouts/BaseLayout.astro` | Bajo | Bajo |
| P0-03 | P0 | Configuración | `siteUrl` está vacío, deshabilitando canonical, og:url, y url en JSON-LD | `src/config/site.ts:14: siteUrl: ''` | Sin canonical, sin og:url, sin url en schema — afecta SEO y compartición en redes | Establecer `siteUrl: 'https://rxltv.github.io/Web_Personal/'` o `'https://rxltv.github.io/Web_Personal/'` | `src/config/site.ts` | Bajo | Bajo |
| P1-01 | P1 | GitHub Pages | Sin `base` configurado en astro.config.mjs para el prefijo `/Web_Personal/` | `astro.config.mjs` no contiene propiedad `base` | El build genera rutas `/` que no coincidirán con la URL real del GH Pages | Añadir `base: '/Web_Personal/'` en `astro.config.mjs` + ajustar todas las rutas de assets | `astro.config.mjs` | Bajo | Alto (cambio global) |
| P1-02 | P1 | Accesibilidad | Skip-link apunta a `#main-content` inexistente | `BaseLayout.astro:76` — `href="#main-content"`, ningún elemento tiene ese id | El skip-link no funciona; usuarios de teclado no pueden saltar el contenido | Añadir `id="main-content"` al `<main>` o al elemento contenedor principal | `src/pages/index.astro`, `src/pages/404.astro` | Bajo | Ninguno |
| P1-03 | P1 | Mantenibilidad | Componentes sin uso en producción: ActivityCard, DiscordBadge, EducationCard, ExperienceItem, PortfolioContent | `grep -rn 'ActivityCard\|DiscordBadge\|EducationCard\|ExperienceItem\|PortfolioContent' src/pages/ src/components/portfolio/ShowcaseGrid.astro` — sin resultados | Código muerto que aumenta la superficie de mantenimiento. Algunos (EducationCard, ExperienceItem) tienen datos asociados en `portfolio.ts` | Eliminar componentes no utilizados y sus imports. Los datos de EDUCATION y EXPERIENCE pueden conservarse para uso futuro documentado | Archivos individuales de componentes | Bajo | Bajo |
| P1-04 | P1 | Rendimiento | Avatar usa `loading="eager"` + `fetchpriority="high"` + `decoding="async"` simultáneamente | `DiscordProfileCard.astro:37-39` | `decoding="async"` puede retrasar la primera pintura del LCP; con eager+fetchpriority debería ser `sync` | Cambiar `decoding="async"` a `decoding="sync"` en el avatar (el único elemento con `fetchpriority="high"`) | `src/components/discord/DiscordProfileCard.astro` | Bajo | Bajo |
| P1-05 | P1 | Rendimiento | Banner WebM de 821 KB sin optimizar | `public/images/profile/banner.webm` es 821 KB sin compresión adicional | Recurso más pesado del sitio — afecta especialmente a usuarios móviles con datos limitados | Comprimir el WebM (reducir tasa de bits, recortar duración, o convertir a MP4 con compatibilidad) o aceptar el peso actual | `public/images/profile/banner.webm` | Medio | Ninguno (solo compresión) |
| P2-01 | P2 | Rendimiento | CSS generado de ~18 KB incluye selectores de Tailwind posiblemente no utilizados | `dist/_astro/BaseLayout.nChxTB9A.css` — 18 KB | El CSS es servido inline en el HTML por Astro; no es bloqueante pero podría reducirse | Usar `@tailwindcss/vite` ya hace purga automática. Verificar si hay clases en `class=` que no se usan realmente. Bajo impacto. | — | Bajo | Mínimo |
| P2-02 | P2 | Accesibilidad | Cat emoji 🐱 sin texto alternativo significativo | `DiscordProfileCard.astro:56`: `<span aria-hidden="true">🐱</span>` | Escondido de AT; correcto si es decorativo pero no comunica información | Si es decorativo, está bien como `aria-hidden`. Dejar como está. | — | Nulo | Ninguno |
| P2-03 | P2 | SEO | Twitter handle vacío — Twitter Card no asocia cuenta | `src/config/site.ts:17: twitterHandle: ''` | Meta `twitter:site` no se renderiza, pero Twitter Card sigue funcionando | Dejar vacío o añadir `@rxltv` si la cuenta existe | `src/config/site.ts` | Bajo | Ninguno |
| P3-01 | P3 | Limpieza | Archivos duplicados: `img/` contiene las mismas imágenes que `public/images/` | `img/perfil.webp` = `public/images/profile/perfil.webp`, etc. | Confusión sobre cuál es la fuente de verdad; ambos se publican en el repo | Elegir un directorio (`public/images/`) y eliminar `img/` del repositorio | `img/` completo | Bajo | Ninguno |
| P3-02 | P3 | Limpieza | Placeholder SVGs se publican en dist/ innecesariamente | `dist/images/avatar-placeholder.svg`, `dist/images/profile/avatar-placeholder.svg`, `dist/images/og-image-source.svg` | Archivos pequeños sin uso en el HTML final (no referenciados) | Eliminar de `public/images/` — no son referenciados por ningún componente | `public/images/` SVGs específicos | Bajo | Ninguno |
| P3-03 | P3 | Privacidad | Datos de educación y experiencia están en el código pero no se renderizan | `portfolio.ts` exporta `EDUCATION`, `EXPERIENCE` pero ningún componente los usa | No hay riesgo; datos profesionales pensados para versión futura. No contienen info sensible. | Documentar como "disponibles para expansión futura" | — | Nulo | Ninguno |
| P3-04 | P3 | Rendimiento | Transition global en todos los `<a>` — `transition: opacity var(--transition-fast)` | `global.css:77-78` | Añade transición a cada enlace, incluso los que nunca cambian de opacidad. Impacto despreciable. | Dejar como está, o acotar a clases específicas si se desea | — | Mínimo | Mínimo |

---

## 5. Rendimiento

### JavaScript
- **Zero JS en `dist/`** — no hay archivos `.js` propios.
- No hay directivas `client:*` en ningún componente Astro.
- El JSON-LD inline no suma peso significativo.

### CSS
- El CSS generado (~18 KB) es servido como archivo estático enlazado desde el HTML.
- Tailwind 4 con Vite purga CSS no utilizado automáticamente.
- No hay CSS bloqueante inline — el CSS se carga con `<link rel="stylesheet">`.

### Imágenes
- **Avatar** (76 KB, WebP): tamaño razonable, dimensiones 192×192 explícitas.
- **Logo TexDock** (19 KB, WebP): bien optimizado, 600×600.
- **OG Image** (6 KB, PNG 1200×630): correcta.
- **SVGs inline**: todos los iconos son inline, sin solicitudes extra.

### Video
- **Banner WebM** (821 KB): el recurso más pesado con diferencia.
  - Se carga con `preload="metadata"`, lo que evita descargar el video completo al cargar la página.
  - Al ser `autoplay` + `loop` + `muted` + `playsinline`, se reproduce automáticamente en móvil.
  - El impacto real depende de visibilidad: si el banner está en el viewport inicial en escritorio, el navegador prioriza su descarga.
  - En móvil, el perfil ocupa el primer viewport, por lo que el video se cargará.

### Layout Shift (CLS)
- Dimensiones explícitas en avatar (`width="192" height="192"`), proyecto y certificado (`600×600`).
- El banner del perfil tiene `height: 110px` fijo en CSS.
- Riesgo bajo de CLS.

### Fuentes
- Sin fuentes externas. Usa `Inter, ui-sans-serif, system-ui, ...` — lista de fallback.
- Inter no se carga explícitamente; se renderiza con la fuente del sistema más cercana.

### Caché
- Los assets generados por Vite incluyen hash en el nombre (`BaseLayout.nChxTB9A.css`), permitiendo caché perpetua.
- Las imágenes en `public/` no tienen hash — se benefician de la configuración de caché del host.

---

## 6. SEO

### Estado actual
- **Title:** "Nicolas Vilca" — correcto, ∼50 caracteres.
- **Meta description:** completa, 155 caracteres, describe la profesión.
- **Canonical:** no se renderiza porque `siteUrl` está vacío.
- **Open Graph:** presente, pero sin `og:url` (depende de `siteUrl`).
- **Twitter Card:** presente, `summary_large_image`.
- **JSON-LD:** no se procesa — **P0**.
- **robots.txt:** permite todo — correcto.
- **Sitemap:** no existe — Astro no genera sitemap por defecto; necesario para SEO multilingüe o con muchas páginas. Para 2 páginas, irrelevante.
- **H1:** único, "Nicolas Vilca Salcedo".
- **Jerarquía:** H1 → H2 (Proyectos, Certificados) → H3 (TexDock, Certificado).
- **Lang:** `es` correcto.
- **OgLocale:** `es_PE` correcto.

### Problemas
1. **P0-02:** JSON-LD literal — no indexable por motores.
2. **P0-03:** `siteUrl` vacío — sin canonical, sin og:url, sin URL en JSON-LD.
3. **No hay sitemap.xml** — opcional para sitio de 2 páginas.
4. **Sin `rel="me"`** — GitHub Pages podría beneficiarse de `rel="me"` en enlaces de redes sociales para verificación. Solo los enlaces en `SocialConnection.astro` usan `rel="me noopener noreferrer"` — correcto.

---

## 7. Accesibilidad

### Hallazgos por severidad

| Severidad | Hallazgo | Archivo |
|---|---|---|
| **Alta** | Skip-link apunta a `#main-content` inexistente (P1-02) | `BaseLayout.astro` |
| **Media** | El cat emoji no tiene texto alternativo — pero es decorativo (aria-hidden correcto) | `DiscordProfileCard.astro` |
| **Media** | Las tarjetas de proyecto tienen `aria-label` con descripción — bien | `ProjectCard.astro` |
| **Media** | Los SVGs de placeholder tienen `aria-hidden="true"` con opacidad reducida — bien | `ProjectCard.astro` |
| **Baja** | `h2` de Certificados usa clase `text-2xl` inline en vez del componente `SectionHeading` — inconsistencia | `ShowcaseGrid.astro` |
| **Baja** | No hay `aria-label` en el `section` contenedor de showcase — el `h2` es suficiente | `ShowcaseGrid.astro` |

### Puntos fuertes
- Skip-link presente (aunque roto).
- `focus-visible` con outline consistente.
- Roles ARIA: `role="status"` en online-dot, `role="list"` en roles, `role="separator"` en divisores.
- Contraste: texto claro (#f5f5f5) sobre fondo oscuro (#0b0b0c) cumple WCAG AA.
- Banner `aria-hidden="true"` y `aria-label` en SVG indicadores.
- Enlaces sociales con `aria-label` descriptivo.
- Tarjeta TexDock completamente clicable con `aria-label`.
- Certificado no clicable — correcto.
- Orden de lectura móvil: perfil → nombre → resumen → proyectos → certificados.
- `prefers-reduced-motion` manejado.
- Zoom al 200%: sin scroll horizontal esperado por el uso de `clamp()` y unidades viewport.

---

## 8. GitHub Pages y rutas base

### Diagnóstico completo

El despliegue será en:
```
https://rxltv.github.io/Web_Personal/
```

Esto requiere que todos los assets usen rutas relativas al prefijo `/Web_Personal/`.

**Estado actual:** todas las rutas son absolutas (`/images/...`, `/favicon.svg`, etc.).

### Rutas que se romperán

| Ruta actual | Referencias | Funciona bajo `/Web_Personal/`? |
|---|---|---|
| `/images/profile/perfil.webp` | `site.ts`, `portfolio.ts`, `DiscordProfileCard.astro` | ❌ Sería `https://rxltv.github.io/images/...` (404) |
| `/images/profile/banner.webm` | `site.ts`, `portfolio.ts`, `DiscordProfileCard.astro` | ❌ Ídem |
| `/images/projects/logo_texdock.webp` | `portfolio.ts`, `ProjectCard` | ❌ Ídem |
| `/images/og-image.png` | `BaseLayout.astro` | ❌ Ídem |
| `/favicon.svg` | `BaseLayout.astro` | ❌ Sería `https://rxltv.github.io/favicon.svg` |
| `/_astro/BaseLayout.xxx.css` | Astro genera automáticamente (depende de `base`) | ❌ Sin `base`, Vite genera `/` |
| `/` (enlaces a inicio) | `404.astro` | ❌ Sería `https://rxltv.github.io/` |

### Solución necesaria

En `astro.config.mjs`:
```js
export default defineConfig({
  output: 'static',
  base: '/Web_Personal/',
  site: 'https://rxltv.github.io',
  // ...
});
```

Con `base` configurado, Astro automáticamente:
- Prefija todas las rutas de assets generados (`/_astro/...` → `/Web_Personal/_astro/...`)
- Ajusta las rutas en el HTML generado para los assets empaquetados

**Pero las rutas en datos (`portfolio.ts`, `site.ts`)** se usan como literales en atributos `src` y deben ajustarse manualmente o usar `import.meta.env.BASE_URL`.

### Estrategia recomendada

Para las rutas en `portfolio.ts` y `site.ts`, hay dos opciones:

**Opción A (recomendada): Usar `import.meta.env.BASE_URL`**
```ts
// site.ts
avatar: `${import.meta.env.BASE_URL}images/profile/perfil.webp`,
```
Esto requiere que el componente evalúe la ruta en tiempo de build.

**Opción B: Rutas relativas desde el HTML**
Como el sitio se despliega en `/Web_Personal/`, se puede usar rutas relativas:
```ts
avatar: '/Web_Personal/images/profile/perfil.webp',
```
Pero esto hardcodea el prefijo.

**Opción C: Importar assets desde `src/`**
Astro permite importar imágenes como módulos. Las rutas se resuelven automáticamente con el `base`. Sin embargo, los datos en `portfolio.ts` son literales string, no imports.

**Conclusión:** La opción A con `import.meta.env.BASE_URL` en los componentes o en los datos es la más flexible. Una alternativa es procesar las rutas en los componentes que usan los datos.

---

## 9. Mantenibilidad

### Componentes sin uso

| Componente | Archivo | ¿Renderizado? | Acción |
|---|---|---|---|
| `ActivityCard.astro` | `src/components/discord/ActivityCard.astro` | No | Eliminar |
| `DiscordBadge.astro` | `src/components/discord/DiscordBadge.astro` | No | Eliminar |
| `EducationCard.astro` | `src/components/portfolio/EducationCard.astro` | No | Eliminar (datos EDUCATION disponibles) |
| `ExperienceItem.astro` | `src/components/portfolio/ExperienceItem.astro` | No | Eliminar (datos EXPERIENCE disponibles) |
| `PortfolioContent.astro` | `src/components/portfolio/PortfolioContent.astro` | No | Eliminar (era wrapper de ShowcaseGrid) |

### Datos no renderizados pero exportados

| Export | Archivo | ¿Se usa en componente? | Acción |
|---|---|---|---|
| `EDUCATION` | `portfolio.ts` | No renderizado (EducationCard sin uso) | Conservar — datos válidos para expansión |
| `EXPERIENCE` | `portfolio.ts` | No renderizado (ExperienceItem sin uso) | Conservar — datos válidos para expansión |
| `ROLE_COLORS` | `portfolio.ts` | No referenciado directamente | Conservar — podría usarse |
| `Roles` | `DiscordProfileCard.astro` | Sí (RolePill) | Correcto |
| `SocialConnection` | `DiscordProfileCard.astro` | Sí | Correcto |

### Archivos duplicados

| Grupo | Archivos | Tamaño |
|---|---|---|
| Avatar | `img/perfil.webp` ↔ `public/images/profile/perfil.webp` | 76 KB c/u |
| Banner | `img/banner.webm` ↔ `public/images/profile/banner.webm` | 821 KB c/u |
| Logo | `img/logo_texdock.webp` ↔ `public/images/projects/logo_texdock.webp` | 19 KB c/u |

### Estilos potencialmente redundantes

- `.intro-block { position: static; margin: 0; }` — ya es el valor por defecto de un div.
- `.showcase-grid { position: static; }` — ya es el valor por defecto.
- Las reglas de reset de escritorio podrían simplificarse si se elimina la vista móvil duplicada.

### Facilidad de mantenimiento

- **Añadir proyecto:** añadir objeto a array `PROJECTS` — trivial.
- **Añadir certificado:** añadir objeto a array `CERTIFICATES` — trivial.
- **Cambiar avatar/banner:** actualizar ruta en `site.ts`/`portfolio.ts` — trivial.
- **Cambiar paleta:** variables CSS en `:root` — centralizado.
- **Datos sociales:** array `SOCIAL_CONNECTIONS` — centralizado.
- **README:** documentación clara de los pasos comunes.

### README desactualizado

El README menciona `scripts/mobile-scroll.js` (eliminado), `PortfolioContent.astro` (eliminado internamente), y referencias a una animación móvil que ya no existe. Requiere actualización después de los cambios de limpieza.

---

## 10. Privacidad y seguridad

- **Sin información de contacto personal:** no hay teléfono, correo, dirección.
- **Sin tokens, API keys, .env:** no se utilizan variables de entorno.
- **Sin secretos en el código:** ninguna credencial comprometida.
- **Sin llamadas a APIs externas:** DiscordProfileCard es puramente visual, sin conexión a Discord.
- **Enlaces externos seguros:** todos usan `target="_blank"` con `rel="noopener noreferrer"` o `rel="me noopener noreferrer"`.
- **Sin formularios:** no hay recolección de datos del usuario.
- **Sin cookies:** no hay almacenamiento ni seguimiento.
- **Sin contenido embebido de terceros:** sin YouTube, Twitter, iframes.
- **Metadatos de imágenes:** las imágenes no contienen metadatos EXIF sensibles (son WebP/WebM exportados para web).

### Riesgo documental

Las imágenes originales en `img/` se publicarán en el repositorio de GitHub. Si alguna contiene metadatos (cámara, GPS, fecha), estos quedarían públicos. Las imágenes actuales son WebP y WebM exportados para web, sin metadatos sensibles.

---

## 11. Archivos posiblemente sin uso

| Archivo | Tamaño | ¿Por qué parece no usarse? | Evidencia |
|---|---|---|---|
| `src/components/discord/ActivityCard.astro` | ~1 KB | No importado en ningún componente ni página | `grep -rn 'ActivityCard' src/` → solo el archivo mismo |
| `src/components/discord/DiscordBadge.astro` | ~1.5 KB | No importado en ningún componente ni página | `grep -rn 'DiscordBadge' src/` → solo el archivo mismo |
| `src/components/portfolio/EducationCard.astro` | ~1 KB | No importado en ningún componente ni página | `grep -rn 'EducationCard' src/` → solo el archivo mismo |
| `src/components/portfolio/ExperienceItem.astro` | ~1.5 KB | No importado en ningún componente ni página | `grep -rn 'ExperienceItem' src/` → solo el archivo mismo |
| `src/components/portfolio/PortfolioContent.astro` | ~0.3 KB | No importado en ninguna página | `grep -rn 'PortfolioContent' src/` → solo el archivo mismo |
| `public/images/avatar-placeholder.svg` | 320 B | No referenciado en ningún componente | `grep -rn 'avatar-placeholder' src/` → sin resultados |
| `public/images/profile/avatar-placeholder.svg` | 320 B | Ídem — son dos copias del mismo placeholder | No referenciado |
| `public/images/og-image-source.svg` | 465 B | Es la fuente editable de la OG image PNG | No referenciado en HTML (solo existe en `public/`) |
| `img/` (directorio completo) | ~900 KB | Contiene originales duplicados de `public/images/` | Mismos archivos, mismo tamaño |

**Nota:** Aunque `EDUCATION` y `EXPERIENCE` tienen datos en `portfolio.ts`, los componentes para renderizarlos existen pero no se usan. Los datos en sí podrían conservarse como preparación para expansión futura.

---

## 12. Optimizaciones que no conviene realizar

| Optimización | Razón para no hacerla |
|---|---|
| Convertir banner WebM a MP4 | El banner usa formato WebM con codecs libres. MP4 añadiría otro archivo y complejidad. Si el navegador soporta WebM (todos los modernos), mantener WebM es correcto. |
| Minificar HTML manualmente | Astro ya minifica HTML en build. No hay ganancia. |
| Eliminar el banner para ahorrar peso | El banner es parte del diseño de la tarjeta Discord. Eliminarlo alteraría visualmente el perfil. |
| Reemplazar WebP por AVIF | AVIF no tiene soporte universal. WebP tiene mejor compatibilidad y tamaño razonable para el avatar (76 KB) y logo (19 KB). |
| Añadir un bundler de imágenes | Astro no tiene integración nativa de image optimization sin integración adicional. Para 3 imágenes y un video, no vale la complejidad. |
| Migrar a otro framework | Astro 7 + Tailwind 4 es moderno y adecuado. Migrar no aportaría beneficio. |
| Añadir lazy loading al avatar | El avatar es el LCP candidate en escritorio (panel derecho) y primer elemento en móvil. Debe cargarse con prioridad alta, no lazy. |
| Eliminar estilos "muertos" de Tailwind | Tailwind 4 con Vite ya purga CSS no usado. Lo que está en `dist/` es lo mínimo necesario. |

---

## 13. Plan de optimización propuesto

### Fase A — Obligatorio antes del despliegue

| # | Objetivo | Archivos | Riesgo | Validación |
|---|---|---|---|---|
| A1 | Configurar `base: '/Web_Personal/'` en `astro.config.mjs` | `astro.config.mjs` | Alto — cambia todas las rutas generadas | Build + preview local con ruta base |
| A2 | Ajustar rutas de assets en datos de portfolio/site para que usen `import.meta.env.BASE_URL` | `src/config/site.ts`, `src/data/portfolio.ts` | Alto — rutas incorrectas romperían imágenes | Verificar `src` en HTML generado |
| A3 | Corregir JSON-LD (extraer a variable frontmatter) | `src/layouts/BaseLayout.astro` | Bajo | Verificar JSON válido en `dist/index.html` |
| A4 | Establecer `siteUrl` | `src/config/site.ts` | Bajo | Verificar canonical y og:url en HTML |
| A5 | Añadir `id="main-content"` al `<main>` | `src/pages/index.astro`, `src/pages/404.astro` | Ninguno | Verificar skip-link funcional |

### Fase B — Rendimiento y SEO de bajo riesgo

| # | Objetivo | Archivos | Riesgo | Validación |
|---|---|---|---|---|
| B1 | Cambiar `decoding="async"` a `decoding="sync"` en avatar | `src/components/discord/DiscordProfileCard.astro` | Bajo | Verificar atributo en HTML |
| B2 | Comprimir banner WebM (reducir bitrate) | `public/images/profile/banner.webm` | Ninguno | Verificar peso reducido |
| B3 | Eliminar placeholders SVG no usados de `public/` | `public/images/*-placeholder.svg`, `og-image-source.svg` | Bajo | Verificar `dist/` sin esos archivos |
| B4 | Actualizar README para reflejar estado actual sin animación móvil | `README.md` | Ninguno | Lectura |

### Fase C — Limpieza interna

| # | Objetivo | Archivos | Riesgo | Validación |
|---|---|---|---|---|
| C1 | Eliminar componentes sin uso | 5 archivos `.astro` | Bajo | `astro check` + build |
| C2 | Eliminar directorio `img/` duplicado | `img/` completo | Bajo | Verificar `public/images/` tiene los originales |
| C3 | Simplificar reglas de reset de escritorio innecesarias | `src/styles/global.css` | Medio — posible regresión visual | Build + revisión visual |

### Fase D — Opcional

| # | Objetivo | Archivos | Riesgo | Validación |
|---|---|---|---|---|
| D1 | Añadir sitemap.xml | Astro no lo genera nativamente; manual | Bajo | Verificar ruta |
| D2 | Añadir archivo CNAME para dominio personalizado (si aplica) | `public/CNAME` | Bajo | Solo si hay dominio |
| D3 | Implementar rutas de assets mediante imports de Astro | Componentes que usan imágenes | Medio | Build + verificación |
| D4 | Implementar sección de Experiencia/Educación si se desea mostrar | Varios archivos | Medio | Diseño + revisión |

---

## 14. Presupuesto de rendimiento recomendado

| Recurso | Límite | Actual | ¿Cumple? |
|---|---|---|---|
| HTML (index) | < 30 KB | 16 KB | ✅ Sí |
| CSS | < 25 KB | ~18 KB | ✅ Sí |
| JavaScript | 0 KB | 0 KB | ✅ Sí |
| Imágenes totales | < 200 KB | avatar 76 KB + logo 19 KB = 95 KB | ✅ Sí |
| Video (banner) | < 500 KB (ideal) / < 1 MB (aceptable) | 821 KB | ⚠️ Aceptable pero mejorable |
| OG Image | < 15 KB | 6 KB | ✅ Sí |
| **Peso total inicial** | < 1.5 MB | ~940 KB | ✅ Sí (domina el video) |
| Solicitudes (página principal) | < 10 | 7 (HTML, CSS, avatar, logo, video, favicon, OG) | ✅ Sí |

**Nota:** El banner WebM es el 87% del peso total. En móvil con datos limitados, el usuario pagará por descargar 821 KB de un video decorativo que quizás ni ve (el perfil ocupa el viewport inicial). Considerar `preload="none"` en móvil para diferir la carga, aunque actualmente usa `preload="metadata"`.

---

## 15. Checklist previo a GitHub Pages

- [ ] Configurar `base: '/Web_Personal/'` en `astro.config.mjs`
- [ ] Configurar `site: 'https://rxltv.github.io'` en `astro.config.mjs`
- [ ] Verificar que todas las rutas de assets usan `import.meta.env.BASE_URL` o el prefijo correcto
- [ ] Corregir JSON-LD en `BaseLayout.astro`
- [ ] Establecer `siteUrl` en `src/config/site.ts`
- [ ] Añadir `id="main-content"` al `<main>` de index y 404
- [ ] Ejecutar `npm run build` con la nueva configuración
- [ ] Verificar `dist/` genera rutas con prefijo `/Web_Personal/`
- [ ] Hacer `npm run preview` para prueba local
- [ ] Probar navegación manualmente en build de producción
- [ ] Configurar GitHub Pages apuntando a `dist/` en la rama (gh-pages o action)
- [ ] Verificar sitio publicado en `https://rxltv.github.io/Web_Personal/`

---

## 16. Comandos de validación posteriores

```bash
# Verificar que el build genera rutas correctas
grep -o 'href="/Web_Personal/' dist/index.html | head -3
grep -o 'src="/Web_Personal/' dist/index.html | head -3

# Verificar JSON-LD válido
python3 -c "
import json, re
with open('dist/index.html') as f:
    m = re.search(r'<script[^>]*ld\+json[^>]*>(.*?)</script>', f.read(), re.DOTALL)
    if m:
        json.loads(m.group(1))
        print('JSON-LD válido')
"

# Verificar canonical
grep 'rel="canonical"' dist/index.html

# Verificar H1 único
grep -c '<h1' dist/index.html

# Verificar Zero JS
find dist -name '*.js' | wc -l

# Verificar tamaño del build
du -sh dist/

# Verificar que no hay archivos no deseados
comm -23 <(find dist -type f | sort) <(echo -e "dist/index.html\ndist/404.html\ndist/favicon.ico\ndist/favicon.svg\ndist/robots.txt") | sort

# Prueba de preview
npm run preview
```

---

## 17. Conclusión

El portafolio de Nicolas Vilca es un sitio bien construido, con decisiones
técnicas acertadas (Zero JS, sin frameworks, datos centralizados, tipado
estricto) y buen rendimiento de base (0.9 MB total, 0 JS, build en ~1 s).

**No está listo para desplegar en GitHub Pages sin cambios.** Los tres
problemas P0 (rutas absolutas, JSON-LD roto, siteUrl vacío) deben resolverse
antes de publicar. Una vez corregidos, el sitio será funcional, accesible, y
con buen rendimiento.

La deuda técnica es baja: componentes sin uso, imágenes duplicadas, y
documentación desactualizada son problemas menores que no afectan la
funcionalidad actual.

**Prioridad máxima antes del despliegue:**
1. Configurar `base` + `site` en Astro
2. Ajustar rutas de assets para que funcionen bajo `/Web_Personal/`
3. Corregir JSON-LD
4. Establecer `siteUrl`

**No se requiere cambiar el diseño ni agregar dependencias.**
