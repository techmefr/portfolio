# Gcompi — dossier de reprise autonome
Date de référence : 2026-12-30. Ce dossier complète les ADR et catalogues existants ; il ne remplace ni les décisions confirmées ni le code. Lire les derniers commits avant toute intervention.

## Mission
Achever le CMS, préparer sa séparation du frontend pour Nidril, puis transformer le design system de Gcompi en bibliothèque source-owned, réutilisable en Astro, Svelte, Nuxt et Capacitor. Le portfolio est le premier consommateur, pas la seule application. Pas de React dans la partie publique (administration Strapi native exceptée). HTML/CSS First, TypeScript natif et SVG en priorité. Ne pas déplacer la priorité CMS.

## Reprise
1. Lire AGENTS.md, CLAUDE.md, README.md, DESIGN.md, COMPONENTS.md, GRAPHICS.md, MOTION.md, BLOCKS.md, les ADR et les PR ci-dessous. Respecter les consignes locales. Vérifier git status, branches, heads, PR/CI et issues ; ne jamais écraser un changement non commité ni une tâche en cours.
2. Actualiser le tableau de suivi dans [TASKS.md](TASKS.md) avec le head, la preuve et la commande. Les observations ci-dessous sont un instantané, pas une autorisation de merge.
3. Exécuter [CMS-SPLIT.md](CMS-SPLIT.md) d'abord ; traiter les étapes indépendantes en branches de travail isolées. Ensuite [UI-REGISTRY.md](UI-REGISTRY.md) et [MOTION-ACCEPTANCE.md](MOTION-ACCEPTANCE.md).
4. Une PR par lot cohérent, tests et preuves sur son dernier head ; pas d'énorme PR mêlant CMS, branding, motion et extraction. Pour corriger #19/#20, intégrer le fix frontend testé de #18 par une PR de sécurité distincte (ou commits sélectionnés après revue) sans inclure le CMS incomplet. Résoudre DESIGN.md en conservant la mascotte validée ET l'audit des références. Ne pas fermer de PR active par simple recouvrement.
5. Les actions réversibles hors production (code, tests, commits, branches, PR, fixtures, documenter) peuvent être réalisées sans demander une validation intermédiaire. Les créations de dépôts définitifs avec une visibilité non confirmée, installation du Vault, changements DNS, secrets réels, publication npm/Pages et déploiement/activation en production restent soumis aux portes d'approbation existantes. Une tâche bloquée n'empêche pas de préparer le code, les tests et les autres tâches admissibles ; ne pas contourner ses gates.

## État observé sur GitHub
| PR | Head observé | Résultat observé |
|---|---|---|
| [#18 Strapi candidate](https://github.com/techmefr/portfolio/pull/18) | `055ecb704ed542556d23b9d70296e762375c25ed` / fix/cms-strapi-5-67 | Draft. CMS integration, Design system checks et CMS lockfile candidate réussis. Le workflow lockfile fabrique un candidat, ne prouve pas l'absence de vulnérabilités CMS ; apps/cms/package-lock.json absent sur ce head. |
| [#19 Octopussy](https://github.com/techmefr/portfolio/pull/19) | `d767cdbd6075f60a8a8efd638f4f5ad5b9b85b59` / feat/octopussy-responsive-branding | CMS integration, seeded preview et visual preview passent ; Design system checks échoue uniquement à l'étape audit haute/critique. npm ci, editorial-build, Astro build/check et tests passent. |
| [#20 Motion Lab](https://github.com/techmefr/portfolio/pull/20) | `e2d58703791c1675f50c0baba09510382976133c` / docs/motion-brew-portable-registry | Draft. CMS integration et seeded preview passent ; Design system checks échoue uniquement à l'audit haute/critique. npm ci, editorial-build, Astro build/check et tests passent. |
Preuves CI : [#18 design](https://github.com/techmefr/portfolio/actions/runs/52762009592), [#18 CMS](https://github.com/techmefr/portfolio/actions/runs/52762009621), [#18 candidat lock](https://github.com/techmefr/portfolio/actions/runs/52762009383), [#19 design](https://github.com/techmefr/portfolio/actions/runs/52502599827), [#20 design](https://github.com/techmefr/portfolio/actions/runs/52787821284), [#20 CMS](https://github.com/techmefr/portfolio/actions/runs/52787821294). Les essais antérieurs Strapi 5.67/5.68 ont signalé 15 high ; reproduire sur les versions actuelles plutôt que considérer ce nombre permanent. Aucun changement de production effectué.

## Definition of done globale
- CMS : installation reproductible avec lockfile commité, aucun contournement de l'audit, accès publié uniquement, vrai PostgreSQL/Strapi, restauration vérifiée, publication durable et rollback, contrat testé.
- Front : anciennes routes et contenus conservés, FR/EN, build statique sans secret ni brouillon, identité Octopussy responsive, audit/smoke/a11y/perf. Aucun framework runtime obligatoire.
- Extraction : backend/front peuvent être installés, testés, versionnés et déployés indépendamment, sans accès DB depuis le front. Vault et Nidril validés en staging isolé avant toute activation.
- UI : types, tokens, composants, blocs, templates originaux, registry machine-readable + CLI sûre et docs pour agents, quatre cibles démontrées (Capacitor sur WebView réelle). Les références Motion Brew ne sont pas un permis de copier. Les statuts sont prouvés par les tests.
- Handoff : chaque tâche a un commit/PR, résultat de test et éventuel blocage reproductible. Ne pas annoncer « terminé » si un gate échoue.
