# Backlog exécutable et journal
Règle : ne cocher qu'avec preuve (commit, commande, résultat, CI dernier head, lien). État initial 2026-12-30. Priorité P0 avant P1. Une tâche est blocked si un gate échoue ; indiquer pourquoi, owner/décision et prochaine vérification. Pas de temps/deadline inventé. Pour toute tâche déjà réalisée en parallèle, vérifier et rattacher la preuve plutôt que refaire.

| ID | Priorité | Dépendances | Tâche / résultat attendu | État initial |
|---|---|---|---|---|
| A00 | P0 | — | Relever heads/CI/PR, worktree isolés, mettre à jour ce tableau | Snapshot dans README |
| C01 | P0 | A00 | Isoler fix frontend de #18; npm ci, tests SVG/parse, Astro, audit high 0; PR sécurité | candidat vérifié #18 |
| C02 | P0 | A00 | Strapi maintenu, lockfile commité, audit graph, build isolé/reproductible x64/arm64; advisory non résolue = blocage | draft #18 |
| C03 | P0 | C02 | Tests live REST FR/EN, published only, ACL, migration, admin, no leaks; fixture contract | partiellement existant |
| C04 | P0 | C03 | Média autorisé et preview privée indépendants, production fail-closed | text-only / à faire |
| C05 | P0 | C03 | Worker persistant, idempotence, retry, rollback, private relay, observabilité | worker local existant |
| C06 | P0 | C02,C03 | Backup/restauration DB/uploads/secret en environnement jetable; RPO/RTO et rollback | drill CI partiel |
| C07 | P0 | C01–C06 | Intégration CMS, lockfile/audit/build/live/restore verts, revue PR #18 | bloqué audit à revérifier |
| F01 | P0 | C07 | Inventaire extraction, deux worktrees/export, historique et contrat versionné | ADR 0003 |
| F02 | P0 | F01 | Tests indépendants front/back, architecture et scripts, parité, aucune dépendance voisin | à faire |
| F03 | P0 | F02, validation nom/visibilité | Créer repo backend privé confirmé ; transfert non destructif; PRs front/backend | décision requise |
| N01 | P0 | F02 | Audit Nidril réel + décision provider Vault; faux provider, matrice permissions, rotation/recovery | à faire |
| N02 | P0 | F03,N01 | Manifests deux projets, secrets refs, relay privé, tests certifs/ACL/release/rollback staging autorisé | à faire |
| N03 | P0 | N02, approbation | Cutover explicite, sauvegarde et rollback, validation DNS/TLS/observabilité | non autorisé actuellement |
| D01 | P1 | C01 | Rebaser PR #19 branding, garder mascotte validée, vérifier PNG/SVG/navigation et audit | PR #19 |
| D02 | P1 | C01 | Rebaser PR #20, résoudre DESIGN.md sans perdre branding ni audit, tous tests verts | PR #20 |
| R01 | P1 | C07,D01,D02 | Inventaire IDs/source/provenance, tokens/core/contrats, architecture registry | prototypes |
| R02 | P1 | R01 | JSON schema/manifest/version, validator, CLI locale sécurisée, tests | à faire |
| R03 | P1 | R01 | Socle primitives ASTRO, CSS, TS, tests multi-instance et no-JS | partiel |
| R04 | P1 | R03 | 23 patterns Motion Lab, preuves par item et docs; integration Gcompi sélectionnée | 23 prototypes |
| R05 | P1 | R02,R03,R04 | Adapters Svelte, Vue/Nuxt, fixtures et SSR, tests browser | à faire |
| R06 | P1 | R05 | Capacitor builds + WebView réelles, touch/safe areas/reduced motion; matrix | à faire |
| R07 | P1 | R02,R03,R05 | Blocks réutilisables de chaque famille, données et états, registry | à faire |
| R08 | P1 | R07 | Templates de chaque famille, installables et intégration fixtures cibles | à faire |
| R09 | P1 | R04–R08 | Catalogue live et docs IA, schema plan application, smoke 3 apps | à faire |
| R10 | P1 | R09 | Audit licence/provenance, a11y/perf/security, validation tous cibles, review; proposition repo/licence | à faire |
| R11 | P2 | R10, accord explicite | Extraction/version/release bibliothèque, publication éventuelle; aucun npm/Pages sans accord | non autorisé actuellement |

C07 est le gate pour lancer une implémentation registry importante. D01/D02 sont des corrections existantes et peuvent être préparées sans détourner les travaux CMS ; specs, tests isolés et plan de migration permis si le CMS est bloqué. N03 n'est pas une condition pour préparer les travaux UI après CMS sécurisé et séparation prête.

## Commandes de départ (vérifier scripts réellement présents sur le head)
```sh
git status --short
git fetch --prune
git log -5 --oneline
npm ci
node tests/integration/editorial-build.mjs
npm run build
npx --no-install astro check
node --experimental-strip-types --test tests/design-system/*.test.ts
npm audit --audit-level=high
```
CMS : utiliser Node 22 et version npm compatible indiquée sur head, installation lockfile (une fois commité) et audit dans apps/cms, Strapi build isolé, workflow CMS integration existant. Ne pas exécuter des scripts de backup/restore sur la production. Vérifier exact workflow/step au dernier head ; réussite des tests ne remplace pas un audit.

## Journal — format obligatoire
Pour chaque exécution, ajouter : date UTC, ID, branche/commit/PR, commande + code retour + résultat synthétique, artefact/CI si disponible, décisions/limitations/reprise. Le journal ne contient ni tokens, ni secrets, ni données CMS réelles. Indiquer explicitement not run lorsqu'un appareil/outil ou accès manque.
