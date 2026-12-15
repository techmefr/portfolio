# ADR 0002 — Public release and discovery boundary
Accepted for implementation 2026-12-16; production activation remains subject to visual approval.

- Maintain the existing synthetic design preview for private CI review; it is not content. Publishing the Pages preview is a separate manual workflow with explicit opt-in. Pushes and PRs produce only an artifact.
- Require an explicit canonical HTTPS SITE_URL for production generation. Build-time discovery derives from published French/English CMS records plus non-draft Markdown blog posts; no seeded data or runtime CMS queries. Keep the existing routes. No external RSS or search dependency: model and XML helpers are server-only. The search interaction operates on server-rendered text using one native script.
- The production release copies only validated ordinary static files; the root preview directory is excluded before the atomic symlink switch. The build directory must be exclusively writable by the publication worker.
- Preserve the last successful release on build/copy failures. Public hosting and protected editorial draft preview still require deployment configuration. A test fixture is used only in CI; the real Strapi/Postgres smoke job remains independent.
- Website publication requires user authorization. An earlier deployed preview is not removed or republished by these changes.
