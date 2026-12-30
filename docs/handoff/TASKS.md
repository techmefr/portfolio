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

## Journal des exécutions

| Date UTC | ID | Branche / PR | Preuve | Résultat, limites, reprise |
|---|---|---|---|---|
| 2026-12-30 | A00 | — | gh pr view #18–#21 | Heads conformes au README ; worktrees isolés créés. |
| 2026-12-30 | C01 | fix/frontend-audit, #22, 9c85203 | Node 24 : npm ci, audit high 0, 26/26, editorial-build, build, astro check 0 erreur (code 0) | Fait en local, revue et CI à confirmer. |
| 2026-12-30 | C02 | fix/cms-strapi-5-67, #18, 6808830 | npm audit : 11 high, 0 critical ; docker build x64 réussi | **blocked**. Sans correctif : html-minifier-terser (toutes versions, 8.0.0 comprise), zod 3 via koa-body et koa-session. 5.68.0 rejeté : lockfile refusé par npm ci (date-fns). arm64 : not run. Décision requise : accepter le risque de build ou attendre Strapi. |
| 2026-12-30 | C03–C07 | — | not run | Dépendent de C02. |
| 2026-12-30 | D01 | #19, 0d95944 | fusion de #22 ; audit 0, 30/30, editorial-build, build, check | Fusion au lieu du rebase, pas de push forcé. |
| 2026-12-30 | D02 | #20, 9513b9b | fusion de #22 et #19 ; audit 0, 32/32, editorial-build, build, check | #20 est désormais empilé sur #19. |
| 2026-12-30 | Nidril front | feat/nidril-publication, #23 | 28/28, editorial-build, build BASE_PATH=/site/, check | docs/nidril-deployment.md. Staging : not run. |
| 2026-12-30 | F01 (préparation) | export local ~/perso/gcompi-cms, sans remote | git filter-branch depuis #18 | Back privé et front public confirmés ; nom gcompi-cms à confirmer. Reste : cms-live.mjs importe src/ du front, cms.yml fait npm ci à la racine. Création distante après C07. |
| 2026-12-30 | N01 (constat) | — | lecture de techmefr/nidril | Pas de coffre dans Nidril (feuille de route) ; le publieur ne sert que du statique. Produit de coffre à choisir. |
| 2026-12-30 | C02 (exception) | #18 | décision du propriétaire du dépôt | Les 11 high sans correctif sont acceptés tant que Strapi et son administration restent inaccessibles depuis Internet (boucle locale ou VPN). Seuls les usages directs ont été vérifiés. Réexamen : 2027-01-31. L'exception tombe si Strapi est exposé ou si un correctif sort. |
| 2026-12-30 | Règle d'administration | — | décision du propriétaire du dépôt | Toute interface d'administration (Strapi, coffre, console Nidril) écoute en local et n'est accessible que par VPN, jamais depuis Internet. |
| 2026-12-30 | C03 | #18, c464db0 | cms-live.mjs et cms-restore-drill.sh sur instance jetable locale x64 (code 0) | Publié FR/EN, brouillons inaccessibles, jeton minimal, dépublication et suppression retirées du build, du RSS, du sitemap et de la recherche. CI du nouveau head à confirmer. Reste : fixtures de contrat versionnées. |
| 2026-12-30 | C04 | — | renderBlocks refuse les images | Contenu texte seul conservé. Médias et prévisualisation privée : à faire. |
| 2026-12-30 | C05 | #23 | lecture de la doc du publieur Nidril | La file durable, le retry manuel et le rollback reviennent au publieur Nidril. Relais privé et test sur serveur : not run. |
| 2026-12-30 | C06 | #18 | cms-restore-drill.sh (code 0) | Base et uploads restaurés en jetable. RPO, RTO et sauvegarde des secrets : à décider. |
| 2026-12-30 | C07 | #22, #23, #18 fusionnées dans main (49d0436) | CI verte avant fusion ; main : audit front 0, 28/28, editorial-build, astro check 0 erreur | Fusion demandée par le propriétaire. Audit CMS : exception en cours. CI CMS integration de main à confirmer. Aucun déploiement. |
