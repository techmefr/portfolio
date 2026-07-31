# gcompi

Site personnel — « j'ai compris ». Astro statique pur, aucun backend, aucune base : le site ne doit jamais tomber parce qu'un service dort.

- **Accueil** — featured (3 projets écrits à la main, narration d'arbitrage) + liste longue générée depuis l'API GitHub au build (`src/content/projects/*.md` pour les featured uniquement).
- **Blog** (`/blog`) — Markdown pur, `src/content/blog/*.md`. Pas de CMS : un article est un arbitrage argumenté, publié rarement, pas de l'actualité.
- **Demos** (`/demos`) — le cœur du site. Essais CSS/JS vivant directement ici (writeup + démo live, style css-tricks/Josh-Comeau), plus des liens vers les démos HeryJs qui vivent dans des apps indépendantes — une démo cassée ne doit jamais faire tomber ce site.

## Hors périmètre

La bibliothèque de composants façon Uiverse (`src/content/components/*.md`) n'est **pas routée publiquement** — stock personnel versionné, pas un produit. Une page locale non déployée pourra un jour les afficher côte à côte.

## Design system

Violet `#c01cff`, vert Razer `#44d62c` réservé aux états actifs, Chakra Petch (titres) + Share Tech Mono (corps), cadres à coins coupés (`.octo-frame` dans `src/styles/global.css`). Un seul endroit pour ces tokens — les futurs effets s'appuient dessus, pas l'inverse.

## Development

```bash
npm install
npm run dev
```

## Structure

- `src/content.config.ts` — schémas des collections (`projects`, `blog`, `demos`, `components`).
- `src/content/projects/*.md` — les 3 projets featured, uniquement.
- `src/content/blog/*.md` — articles.
- `src/content/demos/*.md` + `src/components/demos/*.astro` — un fichier de métadonnées, un composant live par démo.
- `src/components/Nav.astro`, `src/layouts/Layout.astro` — shell partagé.
- `src/pages/` — `index.astro`, `blog/index.astro` + `blog/[slug].astro`, `demos.astro`.
