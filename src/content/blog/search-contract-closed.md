---
title: "Pourquoi le contrat de recherche est fermé"
excerpt: "Un endpoint de recherche ouvert à tout filtre arbitraire finit par fuir des données qu'aucune permission n'a validées."
publishedAt: "2026-07-31"
tags: ["heryjs", "architecture", "search", "sécurité"]
draft: true
---

BROUILLON — à corriger avec les vrais arguments retenus sur HeryJs avant publication.

Un endpoint de recherche générique — accepter n'importe quel champ en filtre, n'importe quelle jointure demandée par le client — est confortable à écrire une fois et coûteux à sécuriser ensuite : chaque nouveau champ exposable doit être revalidé contre les permissions de chaque persona, pour toujours.

Fermer le contrat de recherche — une liste explicite de champs filtrables, décidée au moment où le module est écrit, pas au moment où le client en a besoin — déplace ce coût une seule fois, à la source, plutôt que de le répéter à chaque requête entrante.

Le risque que ça évite concrètement : un filtre `agencyId` accepté sans vérifier qu'il appartient au tenant de l'appelant, exposant les données d'une autre agence par une recherche multi-tenant qui fuit en silence.
