# Motion Lab — exigences par référence et validation
Source : audit des 23 URLs dans les cinq catalogues, branche de [PR #20](https://github.com/techmefr/portfolio/pull/20), docs/motion-showcase.md. Tous les exemples actuels sont originaux et simplifiés, statut prototype Astro. N'utiliser que le nom de référence pour identifier le pattern ; développer formes, styles, assets et mouvements distincts. Aucune copie de code/asset/licence non vérifiée. Le but est une diversité de motions utiles, pas une reproduction visuelle.

| Référence (ID registry) | Livrable original et test d'acceptation spécifique |
|---|---|
| pixel-feature-card | motif CSS/SVG déterministe, texte et lien visibles sans effet, accent hover/focus/touch, grille bornée ; screenshot réduit-motion |
| recap-card | résumé à données injectées, zéro/indisponible distingués, valeurs et période lisibles sans compteur ; détails natifs |
| contact-card | actions contact explicites, disclosure/présentation, liens réels, focus/fermeture ; pas d'info personnelle inventée |
| liquid-card | niveau progressif lié à valeur bornée incl. 0 et max, fallback progress/texte ; motif décoratif actuel à synchroniser si nécessaire |
| flux-card | champ graphique borné, variation d'accent originale, aucun suivi pointeur obligatoire ; arrêt hors focus/viewport |
| particle-card | constellation déterministe, animation finie et faible coût, alternative figée ; pas de frame loop en veille |
| search-modal | dialogue/focus trap natif, Escape, retour focus, résultats, empty/chargement, clavier et recherche sans JS de secours ; payload local injectable et aucun suivi |
| message-composer | vrai champ label/maxlength, brouillon contrôlé, clear et callback submit spécifié, IME/mobile, erreur/disabled, aucune transmission par démo |
| blur-accordion | details/summary et révélation douce, contenu lisible sans blur ni JS, titres accessibles, plusieurs instances |
| liquid-tabs | sélecteur natif ou tabs ARIA complet selon sémantique, clavier directionnel si tablist, état et focus visible, effet secondaire seul |
| sidebar-nav | nav active aria-current, responsive et collapse accessible, clavier/touch, état ouvert indépendant |
| fuse-button | action réversible avec timeout annoncé, alternative sans timer pour action significative, undo, focus stable, cleanup timer destruction |
| hold-to-confirm | maintien optionnel avec progression réelle si retenue, pointerup/cancel/blur/keyboard et confirmation ordinaire, aucune action destructive dans démo |
| bell-toggle | checkbox/switch natif label et état, signal visuel court et statique si réduit-motion, callback sans notification réelle |
| toast-stack | file bornée, annonces live non redondantes, pause/fermeture explicite, focus justifié, messages persistants si critiques |
| pixel-scroll | CSS scroll timeline progressive si support, fallback statique immédiat, texte jamais caché, ne détourne pas scroll |
| pixel-blast | accent matriciel original au focus/click, sans flash rapide, effet fini, contrôle fonctionnel indépendant |
| depth-carousel | scroll-snap natif, next/prev si utile, navigation clavier et touch, ordre linéaire et sans autoplay, profondeur légère optionnelle |
| duo-flip | deux figures accessibles, transition d'accent ou comparaison manuelle, alternative statique, pas de shader copié |
| project-index | liste de vrais projets, tags/liens inchangés, CSS pattern, état sur focus et mobile, pas de scripts ajoutés au portfolio |
| ribbon-gallery | ruban natif responsive, navigation et légendes, pas de wheel hijack ni duplication d'items accessible, défilement réduit-motion |
| deploy-streak | vrai calendrier date/valeur null vs 0, fuseau explicite, tableau/texte et source, labels/keyboard si interaction |
| growth-stream | série avec units, scale, gaps, cumul explicite, valeurs exactes et tableau, pas d'invention de métriques ni couleur seule |

## Garde-fous et audit
- Décomposer MotionCatalog en composants à props et contrôleurs réutilisables ; ne pas conserver ids codés en dur dans un composant instanciable. Contrôleur dispose au démontage, pas de confusion entre instances, timers annulés, SSR et hydration. Les exemples actuels search/composer/fuse/hold/toast sont locaux et ne font pas d'opération métier ; transformer en API de design system, pas en service Gcompi.
- Optimiser Motif SVG (path/group quand le DOM augmente, CSS pour listes nombreuses), aucune dépendance GPU ou shader obligatoire. WebGL/canvas exceptionnel Lab seulement, fallback HTML lisible, seuils/perf et licence revus.
- Protocole validation par référence : screenshots thème clair/sombre + viewport mobile/desktop et reduced-motion, manuel clavier/touch + lecteur d'écran sur interactions, tests automatisés état/error/empty si applicable, multi-instance, cleanup, SSR, absence de JS quand annoncé, profilage sur fixture cible. Conserver résultats machine-readable dans registry, pas déclarer « validé » avant preuves. Régression Gcompi : données existantes, navigation, /preview non publié, branding Octopussy.
- Comparer aux exigences de UI-REGISTRY.md. Motion Lab ne bloque ni CMS ni front/back extraction. Ne pas intégrer les 23 sur la home : sélectionner celles qui servent la lecture (cartes/accordéons, index projets, search, data réelle, galeries) et garder les expériences en Lab. Le bloc ProjectIndex de #20 est la première intégration.
