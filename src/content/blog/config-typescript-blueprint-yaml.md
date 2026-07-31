---
title: "Pourquoi la config est en TypeScript et le blueprint en YAML"
excerpt: "Deux formats pour deux publics différents — celui qui code le framework, celui qui décrit un module métier."
publishedAt: "2026-07-31"
tags: ["heryjs", "architecture", "config"]
draft: true
---

BROUILLON — à corriger avec les vrais arguments retenus sur HeryJs avant publication.

La config du framework (`hery.config.ts`) est écrite par quelqu'un qui code déjà dans le projet : elle a besoin d'autocomplétion, de vérification de types à l'écriture, et d'appeler du code (des factories, des plugins) — TypeScript est le format naturel, pas une contrainte.

Le blueprint d'un module métier est écrit — ou lu — par quelqu'un qui décrit une forme (des champs, des relations, des règles), pas quelqu'un qui programme. YAML reste lisible sans éditeur configuré, se diffe proprement, et n'autorise pas d'accident (pas de logique arbitraire cachée dans ce qui devrait être une déclaration).

Le vrai risque évité : mélanger les deux, et se retrouver avec un blueprint qui exécute du code — perdant la garantie qu'un blueprint est toujours relisable et rejouable sans surprise.
