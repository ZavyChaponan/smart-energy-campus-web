# GitHub Pages readiness report

## Estado

Esta versión está preparada para GitHub Pages mediante GitHub Actions.

## Cambios aplicados

- Añadido `.github/workflows/deploy.yml` con build Astro y despliegue a Pages.
- `astro.config.mjs` ahora calcula `site` y `base` desde variables de GitHub Actions.
- Los enlaces internos del layout, navegación, Dynamic Island y documentación usan `import.meta.env.BASE_URL`.
- Añadido `public/.nojekyll` para evitar procesamiento Jekyll accidental.
- Añadido `LICENSE` con GNU GPL v3 y `COPYING` con SPDX `GPL-3.0-or-later`.
- `package.json` declara `license: GPL-3.0-or-later`.
- README actualizado con instrucciones de publicación.

## Uso previsto

Para repositorios de proyecto, el sitio queda bajo:

```text
https://<usuario>.github.io/<repo>/
```

Para repositorio de usuario/organización o dominio propio, configurar:

```yaml
env:
  SITE_BASE: /
  SITE_URL: https://<dominio>
```

## Nota

El paquete no incluye `node_modules`. GitHub Actions instala dependencias y ejecuta `npm run build` antes de publicar `dist/`.
