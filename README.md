# Nicolas Vilca — Portafolio personal

Sitio web personal de una sola página construido con **Astro** y **Tailwind CSS 4**.

## Stack

- **Astro 7** — generador de sitios estáticos (Zero JS)
- **Tailwind CSS 4** — utilidades CSS con el motor Vite
- **TypeScript** — tipado estricto
- **SVG inline** — iconos sin dependencias externas

## Requisitos

- Node.js ≥ 22.12.0
- npm

## Instalación

```bash
cd ~/Proyectos/Web_Personal
npm install
```

## Desarrollo

```bash
npm run dev
```

## Validación

```bash
npm run check
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Estructura de carpetas

```
Web_Personal/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── scripts/
│   │   └── mobile-scroll.js     ← animación scroll nativa
│   └── images/
│       ├── profile/
│       │   ├── banner.webm      ← video decorativo del perfil
│       │   └── perfil.webp      ← avatar real
│       └── projects/
│           └── logo_texdock.webp ← imagen de TexDock
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── ExternalLinkIcon.astro
│   │   │   ├── SectionHeading.astro
│   │   │   └── SocialIcon.astro
│   │   ├── discord/
│   │   │   ├── ActivityCard.astro
│   │   │   ├── DiscordProfileCard.astro
│   │   │   ├── RolePill.astro
│   │   │   └── SocialConnection.astro
│   │   └── portfolio/
│   │       ├── CertificateCard.astro
│   │       ├── IntroBlock.astro
│   │       ├── PortfolioContent.astro
│   │       ├── ProjectCard.astro
│   │       └── ShowcaseGrid.astro
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   │   └── portfolio.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── 404.astro
│   │   └── index.astro
│   ├── scripts/
│   │   └── mobile-scroll.ts
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
├── README.md
├── tsconfig.json
└── WEB_PERSONAL_Progress_Log.md
```

## Cómo reemplazar el avatar

1. Añadir la imagen a `public/images/profile/`.
2. En `src/data/portfolio.ts`, actualizar `avatar: '/images/profile/tu-archivo.webp'`.
3. Mantener dimensiones cuadradas (mínimo 256 × 256 px recomendado).
4. Optimizar el peso de la imagen antes de publicar.

## Cómo reemplazar el banner

1. Añadir el video a `public/images/profile/banner.webm` (o cambiar la ruta).
2. En `src/data/portfolio.ts`, actualizar `banner: '/images/profile/tu-banner.webm'`.
3. El banner se renderiza como video decorativo (autoplay, muted, loop, playsinline).

## Cómo añadir imágenes a proyectos

En `src/data/portfolio.ts`, dentro del array `PROJECTS`:

```ts
{
  title: 'TexDock',
  // ...
  image: '/images/projects/tu-imagen.webp',  // ← añadir ruta aquí
}
```

La tarjeta se convierte automáticamente de placeholder SVG a imagen real.

## Cómo añadir imágenes a certificados

En `src/data/portfolio.ts`, dentro del array `CERTIFICATES`:

```ts
{
  title: 'Nombre del certificado',
  entity: 'Entidad emisora',
  image: '/images/certificates/tu-imagen.webp',  // ← añadir ruta aquí
}
```

## Cómo configurar la URL pública

En `src/config/site.ts`:

```ts
export const SITE = {
  // ...
  siteUrl: 'https://tudominio.com',  // ← completar aquí
};
```

Esto habilitará la etiqueta canonical y `og:url`. Sin este valor no se renderizan.

## Cómo añadir un segundo proyecto

Añadir un nuevo objeto al array `PROJECTS` en `src/data/portfolio.ts`. Cada proyecto requiere `title`, `description`, `shortDesc`, `url`, `tags` e `image` (o `null`).

## Cómo desplegar

El build genera HTML estático en `dist/`. Copia el contenido de `dist/` a cualquier servidor estático (Netlify, Vercel, GitHub Pages, etc.).

No se configura ningún proveedor por defecto.

## Decisiones de rendimiento

- Sin frameworks de UI (React, Vue, Svelte).
- Sin fuentes externas.
- Sin trackers, iframes ni reproductores.
- Iconos SVG inline sin bibliotecas.
- Imágenes locales con dimensiones explícitas.
- Sin blurs, parallax, canvas ni animaciones CSS automáticas.
- Transiciones CSS solo para hover/focus (150-200 ms).
- Un único script JS nativo (~1 KB) para la animación de scroll en móvil (requestAnimationFrame, passive listener).
- Sin directivas `client:*`.

## Notas importantes

- Este sitio **no realiza llamadas a APIs de Discord**. La tarjeta de perfil es una representación visual estática.
- **No se publica información de contacto** (teléfono, correo electrónico). Tampoco se extraen datos de documentos de referencia.
- La imagen OG se genera con Python + Pillow durante el desarrollo. No es dependencia runtime.

## Pendientes antes de publicar

- [ ] Revisar visualmente en todos los tamaños (escritorio 1366-1920px, móvil 320-430px)
- [ ] Configurar `siteUrl` en `src/config/site.ts`
- [ ] Comprobar la animación móvil en Firefox
- [ ] Añadir imagen real del certificado cuando exista (campo `image` ya preparado)
- [ ] Decidir plataforma de despliegue
