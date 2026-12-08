# CMS foundation — local setup

This is a first implementation, not a deployed service. Docker build and database integration must pass before production use. Dependencies are initially version-pinned at the Strapi package level; a generated lockfile and security review are required before production.

1. Copy infrastructure/.env.example to infrastructure/.env. Fill every value with independently generated random secrets (openssl rand -hex 32); APP_KEYS must contain four comma-separated random keys.
2. Run `docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml up --build -d`.
3. Open http://localhost:1337/admin and create the first administrator locally. Do not expose port 1337 publicly.
4. Configure English and French locales in Settings. Create editorial content; public permissions must remain disabled. Create a custom read-only API token limited to published content read endpoints for the Astro build.
5. Keep tokens out of client code and Git. The Astro integration and protected preview are subsequent work.

## Backups
Use `docker compose -f infrastructure/compose.yaml exec -T db pg_dump -U gcompi -Fc gcompi > gcompi.dump` with the same environment file supplied to Compose. Back up the uploads volume separately; encrypt both backups, keep them off-host, and test restoration in an isolated instance. Never commit backup files.

Production Caddy/TLS, webhook authentication, automated backup retention, restore tests and hosting credentials are not yet configured.
