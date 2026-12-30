# Publication du front par Nidril

Le publieur Nidril construit le front et sert le résultat statique. Il ne déploie pas Strapi ni PostgreSQL.

## Build

| Élément | Valeur |
| --- | --- |
| Commande | `npm ci && npm run build` |
| Dossier de sortie | `dist` |
| Exclusion | `preview` |
| Node | 22.23.4 ou plus |

## Variables

| Nom | Rôle | Secret |
| --- | --- | --- |
| `SITE_URL` | origine HTTPS publique, sans chemin | non |
| `BASE_PATH` | chemin de base, `/` pour un sous-domaine | non |
| `CMS_URL` | adresse de Strapi vue par le build | non |
| `CMS_REQUIRED` | `true` en production | non |
| `CMS_READ_TOKEN` | jeton Strapi en lecture seule (`find`, `findOne` sur les articles publiés) | oui |

## Configuration du publieur

Les noms de domaine sont des exemples.

```json
{
  "listen": "127.0.0.1:7480",
  "repository": "techmefr/portfolio",
  "branch": "main",
  "source": "https://github.com/techmefr/portfolio.git",
  "build": ["sh", "-c", "npm ci && npm run build"],
  "output": "dist",
  "timeout_seconds": 600,
  "root": "/var/lib/gcompi-site",
  "state": "/var/lib/nidril-publish",
  "check": "127.0.0.1:8080",
  "check_host": "portfolio.example.org",
  "exclude": ["preview"],
  "environment": {
    "SITE_URL": "https://portfolio.example.org",
    "BASE_PATH": "/",
    "CMS_URL": "http://127.0.0.1:1337",
    "CMS_REQUIRED": "true"
  },
  "secret_environment": { "CMS_READ_TOKEN": "cms-read" }
}
```

Le dossier de secrets du publieur contient `webhook`, `cms` (16 caractères au moins) et `cms-read`. Aucun de ces fichiers n'entre dans Git.

Le build reçoit un environnement nu : vérifier que `node` et `npm` sont trouvés par le service.

## Déclenchement

- Code : webhook GitHub vers `POST /hooks/git`, signé avec `webhook`.
- Contenu : webhook Strapi (publication, dépublication, suppression) vers `POST /hooks/content`, avec `Authorization: Bearer` égal à `cms`. Ce circuit remplace `scripts/cms-publish-trigger.mjs`.

Strapi en conteneur n'atteint pas la boucle locale de l'hôte : prévoir un relais privé.

## Administration

Toute interface d'administration (Strapi, coffre, console Nidril) écoute en local et n'est accessible que par VPN. Seul le site statique est public. Le Compose n'expose Strapi que sur `127.0.0.1` : l'accès par VPN se règle côté serveur.

## Coffre à secrets

Nidril n'a pas encore de gestion de coffre. Le plus simple est qu'un agent du coffre écrive les trois fichiers dans le dossier de secrets, avec des droits limités au compte du publieur. Le produit (OpenBao, Vault) reste à choisir.

Le front ne reçoit que `cms-read`, `cms` et `webhook`. Les clés de Strapi et les mots de passe PostgreSQL restent côté back.

## Avant la mise en production

Les portes de [docs/handoff/TASKS.md](handoff/TASKS.md) s'appliquent : audit du CMS, sauvegarde et restauration, approbation explicite du basculement, DNS et TLS.
