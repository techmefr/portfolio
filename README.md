# portfolio

Personal portfolio — Astro + Tailwind. Projects are content-collection entries in `src/content/projects/`.

A `components/` collection exists (`src/content/components/`) in anticipation of a future Uiverse/CodePen-style component gallery, filterable by framework (React, React Native, Vue, Svelte, Astro, Nuxt) — not built yet.

## Development

```bash
npm install
npm run dev
```

## Structure

- `src/content.config.ts` — content collection schemas (`projects`, `components`).
- `src/content/projects/*.md` — one file per featured project.
- `src/layouts/Layout.astro` — shared page shell.
- `src/pages/index.astro` — homepage, lists projects from the collection.
