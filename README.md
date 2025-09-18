# Audio Plugins (React + Vite + Tailwind)

Proyecto generado a partir de un HTML original. Se convirtió a React con Vite, se configuró TailwindCSS y se organizaron componentes.

## Requisitos
- Node.js 18+ recomendado

## Ejecutar el proyecto
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. (Una sola vez) Descargar las imágenes externas al directorio local:
   - Ya configuré el proyecto para usar assets locales en `public/image_assets/`.
   - Descarga el fondo del hero a `public/image_assets/hero-bg.jpg` (si aún no existe).
3. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Estructura relevante
- `index.html`: HTML base para Vite.
- `src/`: Código React.
  - `src/components/Header.jsx`, `HeroSection.jsx`, `ProductsSection.jsx`, `TestimonialsSection.jsx`, `SupportSection.jsx`, `CommunitySection.jsx`, `Footer.jsx`.
  - `src/App.jsx`: Composición de las secciones.
  - `src/index.css`: Tailwind directives + estilos globales.
- `public/image_assets/`: Carpeta con las imágenes locales descargadas.

## TailwindCSS
- Configurado en `tailwind.config.js` con `darkMode: 'class'` y una paleta extendida (`primary`, `background-light`, `background-dark`).
- Plugins: `@tailwindcss/forms` y `@tailwindcss/container-queries`.

## Navegación
- El `Header` enlaza a secciones internas: `#products`, `#support`, `#community`, `#testimonials`.
- Habilitado `scroll-behavior: smooth;` en `src/index.css` para desplazamiento suave.

## Imágenes
- Todas las rutas de imágenes en el código apuntan a archivos locales en `public/image_assets/`.
- Fondo del hero: `/image_assets/hero-bg.jpg`.

