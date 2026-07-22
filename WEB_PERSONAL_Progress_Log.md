# Web_Personal — Registro de progreso

**Fecha:** 2026-07-22
**Última actualización:** 2026-07-22
**Objetivo:** Portafolio personal de Nicolas Vilca — modo oscuro, minimalista, refinado
**Stack:** Astro 7 + Tailwind CSS 4 + TypeScript + JavaScript nativo (solo móvil)

## Comandos ejecutados

```bash
# Creación del proyecto
npx create-astro@latest ~/Proyectos/Web_Personal --template minimal --no-install --no-git --no-ai --skip-houston

# Instalación de dependencias base
npm install

# Tailwind CSS 4 + Vite plugin
npm install tailwindcss @tailwindcss/vite

# Herramientas de desarrollo
npm install --save-dev @astrojs/check typescript
```

## Archivos creados/modificados

### Modificados
- `astro.config.mjs` — devToolbar deshabilitado
- `src/styles/global.css` — paleta oscura, layout escritorio (grid 2 columnas), escena móvil (scroll con JS), cuadrícula doble (Proyectos + Certificados), tarjetas cuadradas, animación reducida, halos de fondo
- `src/data/portfolio.ts` — limpieza de datos antiguos, avatar y banner reales añadidos
- `src/config/site.ts` — avatar y banner reales
- `src/pages/index.astro` — layout unificado con una sola etiqueta H1, escena móvil y grid escritorio
- `src/components/discord/DiscordProfileCard.astro` — banner con video WebM, avatar real, indicador online más grande, sin badges ni customStatus
- `src/components/portfolio/ProjectCard.astro` — tarjeta completa clicable sin botón "Visitar", imagen real con object-fit contain
- `src/components/portfolio/CertificateCard.astro` — cuadrada, sin enlace, placeholder SVG ámbar
- `src/components/portfolio/PortfolioContent.astro` — ahora solo renderiza ShowcaseGrid
- `README.md` — documentación actualizada
- `WEB_PERSONAL_Progress_Log.md` — este archivo

### Nuevos
- `src/components/portfolio/IntroBlock.astro` — contenedor único para H1 + presentación
- `src/components/portfolio/ShowcaseGrid.astro` — dos columnas (Proyectos / Certificados)
- `src/scripts/mobile-scroll.ts` — animación scroll nativa en móvil (requestAnimationFrame, passive listener)
- `public/scripts/mobile-scroll.js` — copia estática del script para producción
- `public/images/profile/perfil.webp` — avatar real (copia de img/perfil.webp)
- `public/images/profile/banner.webm` — banner real (copia de img/banner.webm)
- `public/images/projects/logo_texdock.webp` — imagen de TexDock (copia de img/logo_texdock.webp)

### Eliminados lógicamente (ya no se renderizan)
- miau miau, Vilca Salcedo/Nicolas en bio, Jugando a..., copyright, Educación, Experiencia profesional, cita sistemas formales, badges, customStatus, quote, placeholders NV, "Visitar", "Ver certificado"

## Decisiones de diseño

- **Modo oscuro global:** fondo #0b0b0c, superficie #111214, texto #f5f5f5
- **Acentos:** violeta (#a78bfa) para Proyectos, ámbar (#fbbf24) para Certificados, cian (#22d3ee) secundario
- **Tipografía:** Inter / system-ui, 16px base (17px en escritorio)
- **Layout escritorio:** grid de dos paneles — izquierda scrollable (overflow-y auto), derecha fija con perfil centrado
- **Layout móvil:** escena sticky de 180svh con perfil que se desplaza a la izquierda y nombre que asciende desde abajo, seguido de contenido en flujo normal
- **Animación móvil:** JavaScript nativo con requestAnimationFrame + passive scroll, actualiza variable CSS `--mobile-scroll-progress`. Fallback estático sin JS y con prefers-reduced-motion.
- **Tarjetas cuadradas:** aspect-ratio 1/1, width min(100%, 280px) escritorio, min(76vw, 245px) móvil
- **Proyectos + Certificados lado a lado** en escritorio (grid 2 columnas), apilados en móvil
- **Un solo H1** en todo el documento HTML
- **Zero JS** en dist excepto script manual móvil

## Decisiones de SEO

- Title: "Nicolas Vilca"
- H1: "Nicolas Vilca Salcedo"
- Meta description personalizada
- Open Graph + Twitter Card
- JSON-LD tipo Person con sameAs
- siteUrl vacía por defecto (TODO)
- Canonical y og:url condicionales

## Validaciones

```bash
npm run check   # 0 errors, 0 warnings, 0 hints
npm run build   # 2 páginas construidas, 0 errores
```

## Pendientes manuales

- [ ] Revisar visualmente en todos los tamaños (escritorio 1366–1920px, móvil 320–430px)
- [ ] Configurar `siteUrl` en `src/config/site.ts` con el dominio definitivo
- [ ] Comprobar la animación móvil en Firefox (navegador principal del usuario)
- [ ] Añadir imagen real del certificado cuando exista (campo `image` ya preparado)
- [ ] Decidir plataforma de despliegue

---

## Fase: GitHub Pages readiness — 2026-07-22

**Rama:** `fix/github-pages-readiness`
**Objetivo:** Preparar el sitio para publicación en `https://rxltv.github.io/Web_Personal/`

### Configuración site/base

- `astro.config.mjs`: añadido `site: 'https://rxltv.github.io'`, `base: '/Web_Personal/'`
- `src/config/site.ts`: `siteUrl` cambiado de `''` a `'https://rxltv.github.io/Web_Personal/'`

### Rutas corregidas

Estrategia: almacenar rutas lógicas sin `/` inicial en los datos, resolver con `withBase()` en el componente que renderiza.

- `src/lib/paths.ts` — creado con `withBase()` y `absoluteUrl()`
- `src/config/site.ts`: rutas normalizadas a `images/profile/perfil.webp`, `images/profile/banner.webm`
- `src/data/portfolio.ts`: mismas rutas normalizadas + `images/projects/logo_texdock.webp`
- `DiscordProfileCard.astro`: `withBase()` en avatar `<img>` y banner `<source>`
- `ProjectCard.astro`: `withBase()` en imagen de proyecto
- `CertificateCard.astro`: `withBase()` en imagen de certificado
- `BaseLayout.astro`: `withBase('/favicon.svg')`, `absoluteUrl()` para og:image y JSON-LD image

### JSON-LD reparado

Causa raíz: `JSON.stringify(...)` se ejecutaba dentro del template Astro sin variable intermedia, y faltaba `set:html` para inyectar el JSON como HTML. Solución: extraer `structuredData` al frontmatter y usar `<script set:html={JSON.stringify(structuredData)}>`.

### Canonical / Open Graph

- canonical: `https://rxltv.github.io/Web_Personal/` (siempre presente, sin condición)
- og:url: siempre presente
- og:image: `https://rxltv.github.io/Web_Personal/images/og-image.png` (absoluta)
- favicon: `/Web_Personal/favicon.svg`

### Skip-link reparado

- `src/pages/index.astro`: `<main id="main-content">`
- `src/pages/404.astro`: `<div id="main-content">` y enlace "Volver al inicio" usa `withBase('')`

### Archivos modificados

- `astro.config.mjs`
- `src/config/site.ts`
- `src/data/portfolio.ts`
- `src/layouts/BaseLayout.astro`
- `src/components/discord/DiscordProfileCard.astro`
- `src/components/portfolio/ProjectCard.astro`
- `src/components/portfolio/CertificateCard.astro`
- `src/pages/index.astro`
- `src/pages/404.astro`

### Archivos creados

- `src/lib/paths.ts`

### Comandos ejecutados

```bash
npm run check   # 0 errors, 0 warnings, 0 hints
npm run build   # 2 páginas, 0 errores, 0 JS
```

### Validación de rutas base (preview local)

```
200 http://127.0.0.1:4328/Web_Personal/
200 http://127.0.0.1:4328/Web_Personal/favicon.svg
200 http://127.0.0.1:4328/Web_Personal/images/profile/perfil.webp
200 http://127.0.0.1:4328/Web_Personal/images/profile/banner.webm
200 http://127.0.0.1:4328/Web_Personal/images/projects/logo_texdock.webp
200 http://127.0.0.1:4328/Web_Personal/images/og-image.png
```

### Validación JSON-LD

JSON-LD válido, analizado correctamente con Python: name, url, sameAs presentes.

### Sin cambios visuales

`git diff -- src/styles/global.css` — sin cambios. No se modificó CSS visual.

### Pendientes

- [ ] Crear workflow de GitHub Actions (`.github/workflows/deploy.yml`)
- [ ] Desplegar en `https://rxltv.github.io/Web_Personal/`
- [ ] Limpieza de archivos sin uso (componentes no utilizados, placeholders, `img/`)
- [ ] Actualizar README para reflejar estado actual

### Siguiente fase

Workflow de GitHub Pages para build + deploy en rama `gh-pages`.

---

## Fase: Workflow GitHub Pages — 2026-07-22

**Rama:** `ci/github-pages-deploy`
**Objetivo:** Crear workflow de despliegue automático a GitHub Pages

### Workflow creado

- `.github/workflows/deploy.yml`

### Acciones utilizadas

- `actions/checkout@v7` — checkout del repositorio
- `withastro/action@v6` — instala dependencias, ejecuta build y sube el artifact
- `actions/deploy-pages@v5` — despliega el artifact a GitHub Pages

### Eventos que activan el despliegue

- `push` en rama `main`
- `workflow_dispatch` (manual)

### Permisos configurados

- `contents: read`
- `pages: write`
- `id-token: write`

### Concurrencia

- Grupo `github-pages` con `cancel-in-progress: false` (no cancela despliegues en curso)

### Validaciones ejecutadas

```bash
npm run check   # 0 errors, 0 warnings, 0 hints
npm run build   # 2 páginas, 0 errores
git diff --check  # sin errores de whitespace
```

### Archivos creados

- `.github/workflows/deploy.yml`

### No modificados

- `package.json`, `package-lock.json`, `astro.config.mjs`, `src/`, `public/` — sin cambios

### Pendientes

- [ ] Crear repositorio remoto (`origin`) si no existe
- [ ] Configurar GitHub Pages en Settings → Pages → Source: "GitHub Actions"
- [ ] Hacer push de la rama `main` (con todos los cambios)
- [ ] Verificar URL pública: `https://rxltv.github.io/Web_Personal/`
- [ ] Comprobar que canonical, OG, JSON-LD son correctos en producción
- [ ] Limpieza de archivos sin uso (componentes no utilizados, placeholders, `img/`)
- [ ] Actualizar README para reflejar estado actual
