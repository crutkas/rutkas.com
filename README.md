# www.rutkas.com

Home of **Rutkas Design** and family projects.

Live target: **https://www.rutkas.com**

## Stack

[Astro](https://astro.build) static site, ready for GitHub Pages deployment via `.github/workflows/deploy.yml` on every push to `main`.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
npm run preview   # serve the built site
```

## Where things live

| What | Where |
| --- | --- |
| Links, descriptions, craft notes | `src/data/site.ts` |
| Brand mark & lockup components | `src/components/RutkasMark.astro`, `src/components/RutkasLockup.astro` |
| Palette, typography, tokens | `src/styles/global.css` |
| Homepage & 404 | `src/pages/index.astro`, `src/pages/404.astro` |
| Standalone brand SVGs & CNAME | `public/brand/`, `public/CNAME` |
