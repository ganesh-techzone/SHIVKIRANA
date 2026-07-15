# Shiv Kirana Store | शिव किराणा स्टोअर

Premium bilingual (Marathi/English) website for **Shiv Kirana Store**, Brahmangaon, Maharashtra — owner **Kishor More**.

## Tech stack
React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion + react-router-dom + react-i18next.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Deploy

- **Netlify** — drop the repo in, `netlify.toml` is already configured.
- **Vercel** — import the repo, `vercel.json` handles SPA rewrites.
- **GitHub Pages** — push to `main`; `.github/workflows/deploy.yml` builds and deploys automatically. Enable Pages → Source: GitHub Actions in repo settings.

## Project structure

```
src/
  components/   reusable UI (Navbar, Footer, Hero, ProductCard, ...)
  pages/        one file per route
  i18n/         i18next setup + en/mr translation JSON
  hooks/        custom hooks (theme, scroll reveal)
  types/        shared TypeScript types
public/         static assets, manifest, robots.txt, sitemap.xml
```

## Editing store details

All store facts (phone, address, map link, hours) live in `src/data/store.ts` — edit there and every page updates.
