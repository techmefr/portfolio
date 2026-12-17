# CMS foundation — local setup and recovery

Strapi 5/PostgreSQL are self-hosted. This repo does not provision production hosting or secrets. Read [live validation](cms-live-validation.md), [editorial publication](editorial-publication.md) and [publication worker](publishing.md).

## Fresh installation

1. Copy infrastructure/.env.example to infrastructure/.env and restrict permissions (chmod 600). Fill each value with an independent random secret (openssl rand -hex 32); APP_KEYS contains four comma-separated random keys. Never reuse the database administration secret for the application.
2. Run `docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml up --build -d`. The first boot creates a PostgreSQL administrator and an independent application role gcompi. The latter owns its data/schema but has no superuser, role creation, database creation, replication or row-level-security bypass powers. PostgreSQL is not published to the host. The administrator credential is never injected into Strapi.
3. Open http://localhost:1337/admin and create the first administrator locally. Do not expose port 1337 publicly; use a private administrative connection.
4. Configure English and French in Settings. Keep public permissions disabled. Create a custom API token with only article find and findOne for static builds and securely supply it to the build process. Do not expose tokens through PUBLIC_ or Git.

### Existing volumes

Older versions initialized the PostgreSQL cluster using gcompi as superuser. Initialization scripts run only on a fresh PostgreSQL data directory, and the new health check deliberately refuses a legacy privileged role. **Do not remove the old volume or change roles in-place without a tested recovery plan.**

For a legacy instance: take a consistent database and uploads backup using the **old checkout and its existing Compose config** while Strapi is stopped. Preserve the old secrets securely. Test the backup in a separate machine or project/volume first. Then stop the old CMS, start a new project with fresh data volumes and separate database admin/app credentials, and restore the data with the new app role using pg_restore --no-owner --no-acl --exit-on-error into an empty gcompi database (start only db initially). Restore uploads into the new volume with ownership matching the CMS node user. Retain the old project and volumes until the new instance passes login, locale, upload, publish and rollback checks. Never run down -v against a non-disposable project. In migration, confirm media and admin credentials separately; rotate tokens and secrets after restoration as appropriate.

## Consistent backup

On a Linux host with Docker Compose, GNU coreutils and tar, run from the deployment checkout:

```bash
bash infrastructure/backup.sh --stop-cms /absolute/private/backup-directory
```

This explicitly pauses Strapi if running, dumps the application database, captures the uploads volume, validates archive readability and atomically finalizes a private directory with SHA256SUMS. Strapi is restarted if originally running, even on failure. Schedule only in an agreed maintenance window and exclude other writers. The backup does not include secrets or PostgreSQL cluster administration credentials. The backup root must not be in the checkout or served by Caddy.

Encrypt the directory using the operator's approved backup system, store an off-host copy, restrict access and configure retention/alerting. SHA256SUMS verifies integrity, not authenticity. Preserve credentials and configuration with a separate approved secret backup. Do not use CI artifacts as production backups.

## Restore rehearsal

The CI drill restores into a disposable database owned by the app role and an isolated uploads directory, checks row counts and a synthetic upload, verifies the application is nonprivileged, and checks restart. It never restores over production. For real recovery, validate the backup checksums before restoring, inspect archives for unsafe paths and links, restore into a fresh isolated database and uploads volume, and perform a real editorial acceptance test before switching traffic. Keep the existing deployment intact until acceptance. Target hosting and operational retention remain to be configured.

Production Caddy/TLS, private webhook relay, final audited CMS lockfile and target-environment restore drill are required before public launch.
