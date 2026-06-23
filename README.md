# Smart Energy Campus Web

Sitio estático en Astro para presentar la propuesta Smart Energy Campus y su documentación pública final.

## Objetivo

Este paquete contiene una página principal llamativa, documentación técnica en Markdown, navegación accesible y una sección de contacto/código con placeholders para futuras publicaciones en GitHub, GitLab u otros repositorios.

La documentación describe la propuesta final y su arquitectura objetivo. No incluye material legacy, historial de pruebas internas ni estados intermedios de desarrollo.

## Estructura

```text
src/
  components/
    DynamicIsland.astro
    DocsSidebar.astro
  layouts/
    BaseLayout.astro
    DocsLayout.astro
  pages/
    index.astro
    contact/index.astro
    docs/*.md
  styles/global.css
public/favicon.svg
```

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Accesibilidad

- HTML semántico.
- Skip link.
- Navegación por teclado.
- Contraste alto sobre fondo oscuro.
- `prefers-reduced-motion`.
- Dynamic Island con `aria-expanded`, foco y cierre por Escape.

## Personalización

Los links de repositorio y contacto se encuentran en `src/pages/contact/index.astro` como placeholders. Sustituirlos cuando se publiquen los canales oficiales.

## GitHub Pages

Este paquete está preparado para publicarse con GitHub Pages mediante GitHub Actions.

1. Subir el proyecto a un repositorio GitHub.
2. En `Settings → Pages`, seleccionar `GitHub Actions` como fuente de despliegue.
3. Hacer push a `main` o ejecutar manualmente el workflow `Deploy to GitHub Pages`.

El archivo `astro.config.mjs` infiere automáticamente `base` desde `GITHUB_REPOSITORY` para repositorios de proyecto (`https://<usuario>.github.io/<repo>/`). Para un dominio propio o repositorio `usuario.github.io`, usar `SITE_BASE=/` y `SITE_URL=https://<dominio>` en el workflow.

## Licencia

Este sitio y su código fuente se distribuyen bajo GNU General Public License, version 3 or any later version (`GPL-3.0-or-later`). Ver `LICENSE` y `COPYING`.
