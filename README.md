# gabo52.github.io

Portafolio de **Gabriel Durán**, Machine Learning Engineer. Sitio estático bilingüe (ES `/` · EN `/en/`) hecho con Next.js 16, TypeScript y Tailwind CSS 4, publicado en GitHub Pages.

**En vivo:** https://gabo52.github.io

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera ./out (sitio estático)
npm run lint
npm run og         # regenera public/og/og-es.png y og-en.png
npm run pending    # lista los datos marcados como [PENDIENTE]
```

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Textos en español | `src/content/es.ts` |
| Textos en inglés | `src/content/en.ts` |
| Email, LinkedIn, GitHub, CV, URL del sitio | `src/lib/site.ts` |
| Colores (claro / oscuro) | `src/app/globals.css` |
| Title, description, Open Graph | `src/lib/seo.ts` |
| CV descargable | `public/cv/` |

Un enlace con `href: null` o un texto con `[PENDIENTE…]` se muestra resaltado en el sitio para que no se olvide completarlo.

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: instala, pasa el lint, compila con `output: 'export'`, agrega `.nojekyll` y publica `./out` en GitHub Pages. En **Settings → Pages**, la fuente debe ser **GitHub Actions**.
