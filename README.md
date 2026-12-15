# gcompi

« Explorer, expérimenter et approfondir, pour pouvoir dire : j'ai compris. »

Gcompi est un média technologique indépendant, un espace d'expérimentation et une vitrine open source. Le site public reste statique et HTML/CSS-first : il ne dépend pas d'un service disponible à la consultation. Astro conserve les routes et contenus existants. Strapi 5/PostgreSQL gère les contenus éditoriaux ; les builds lisent son REST côté serveur. Voir [DESIGN.md](DESIGN.md) et [ADR 0001](docs/adr/0001-editorial-platform.md).

## Développement

```bash
npm ci
npm run dev
npm run build
npx --no-install astro check
node --experimental-strip-types --test tests/design-system/*.test.ts
```

Node 22.23.4+ pour Astro, Node 22 pour le CMS. Le build hors ligne n'exige pas de CMS. Le build de production requiert CMS_URL, CMS_READ_TOKEN, CMS_REQUIRED=true et SITE_URL (origine HTTPS). Ne jamais exposer le jeton via PUBLIC_ ni dans Git.

## Structure actuelle

- `src/content/` : collections Markdown réelles (projects, blog, demos, components, log). Les anciennes routes /blog, /log et /demos sont conservées.
- `src/lib/content/` : transport REST serveur isolé, rendu de blocs éditoriaux, découverte des publications.
- `src/pages/magazine/`, `learn/`, `guides/` : articles Strapi publiés, FR et EN.
- `src/pages/preview/` : prototype visuel synthétique distinct, non destiné à une publication réelle. Le site public de production ne doit pas embarquer ces pages.
- `apps/cms/` et `infrastructure/` : socle Strapi et Compose ; voir [installation](docs/cms-setup.md), [workflow éditorial](docs/editorial-publication.md) et [publication statique](docs/publishing.md).
- `DESIGN.md`, `COMPONENTS.md`, `GRAPHICS.md`, `MOTION.md`, `BLOCKS.md` : direction visuelle et catalogues avec états d'implémentation distincts. Lisez aussi la [matrice de réutilisation](docs/reuse-matrix.md).

## Publication et validation

La production exige un CMS configuré, le déploiement privé validé, sauvegarde/restauration, audit sécurité/accessibilité/performance et approbation visuelle. Les tests de démonstration ne sont pas un contenu éditorial. Les PR doivent être vertes sur leur dernier head. Aucun déploiement public automatique : la prévisualisation Pages est une action manuelle explicitement autorisée.
