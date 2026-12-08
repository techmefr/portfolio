# ADR 0001 — Editorial platform
Accepted 2026-12-08.

Astro remains a static public frontend. Strapi 5 and PostgreSQL provide editorial administration. GitHub remains authoritative for executable components, tests, registry and releases. No React in the public frontend; Strapi's native administration is exempt.

Keep the existing Astro root during the MVP. Add apps/cms and packages/content-sdk incrementally. The SDK boundary is independent of Astro; adopt nexdk only after verifying its actual API and compatibility. Use authenticated REST reads at build time, never expose API credentials to browser code. Preserve existing Markdown routes during migration. Production builds must fail on CMS fetch errors rather than silently erase content; the previous successful static deployment remains available.

Docker Compose, persistent PostgreSQL and uploads, Caddy for production TLS, protected preview and authenticated publication trigger are the target. No public CMS roles or draft access by default. Local development binds to loopback. Production hosting, credentials, backup destination and domain remain deployment prerequisites. No public deployment before final visual approval.

This ADR supersedes earlier no-backend statements, not the approved visual direction or catalog acceptance criteria.
