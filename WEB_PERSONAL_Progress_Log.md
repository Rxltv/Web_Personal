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
