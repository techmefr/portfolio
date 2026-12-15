# Static editorial publishing

This is a local/self-hosted publication worker, not a deployed service. A successful Astro build is copied to an immutable release directory; a symlink switch keeps the previous public release intact if a build fails. Linux/POSIX filesystem required. Run exactly one worker per deployment root under a dedicated unprivileged user. Never share the working checkout with concurrent manual builds.

## Configuration

- Install the frontend dependencies with npm ci in a dedicated checkout.
- Set CMS_URL, CMS_READ_TOKEN (read-only published content), CMS_WEBHOOK_SECRET (random 32+ byte secret), STATIC_DEPLOY_ROOT (absolute directory outside the checkout), SITE_URL (canonical HTTPS origin, without a path).
- Run node scripts/cms-publish-trigger.mjs from the checkout under a process supervisor.
- The worker binds only to 127.0.0.1:8787 by default. Strapi in Docker cannot reach the host loopback directly: configure a private authenticated relay or an explicitly reviewed network arrangement before enabling webhooks. Do not expose the worker publicly.
- Configure Strapi webhook for publish, unpublish and delete, with Authorization: Bearer <secret>. The worker accepts POST /publish; other events are ignored.
- Serve STATIC_DEPLOY_ROOT/current via Caddy. Set the actual domain and TLS configuration at deployment. Do not expose releases, secrets, CMS admin or the checkout.
- Initial publication (SITE_URL and CMS credentials exported): CMS_REQUIRED=true npm run build, then node scripts/publish-static.mjs dist /absolute/deploy/root.

The webhook acknowledgement means queued, not published. Inspect worker logs for completion. Requests are coalesced and builds serialized; failures leave the previous release active. Queue is in memory; restart requires a fresh publish trigger. Retention and monitoring must be configured before production; do not remove the active release or the rollback release. Manual rollback: atomically repoint current to a known prior release using a temporary symlink and rename on the same filesystem.

Protected draft preview and CMS media delivery remain separate follow-up work. No hosting or production secrets are configured in this repository.

The production publisher excludes the root preview directory and rejects symlinks or special files in the remaining build output. Deploy from an isolated checkout with no concurrent writer. The existing public Pages preview is a separate, manually approved synthetic artifact.
