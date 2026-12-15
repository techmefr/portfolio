# Live CMS integration and publication authorization

Strapi 5.31.0 source review (tag v5.31.0): the core collection controller validates and sanitizes ctx.query and the collection service passes it to the document API. A find permission alone is not a guarantee of published-only reads. The article content-API controller now rejects status other than published and explicitly fixes the default to published on find and findOne. The Strapi native admin/editor remains the separate draft editing surface. No new public preview route accepts drafts.

The real CMS workflow starts a fresh disposable PostgreSQL and Strapi instance. It registers a CI-only first admin, ensures fr/en locales, creates two narrowly scoped ephemeral API tokens (article create, and article find/findOne), writes synthetic published and draft entries, then asserts:
- published French and English reads via the existing server adapter;
- no draft through REST, with or without explicit status;
- no anonymous reads, unrelated collection reads or writes by the build token;
- real Astro static output and RSS include only published fixtures and do not contain the reader token.

The test must run against the disposable loopback CI environment only. The temporary credentials are masked and container volumes are destroyed on completion. No test fixture is used as actual editorial content or uploaded as a site artifact.

Private admin endpoints used in the test are pinned to the installed Strapi version and must be rechecked when Strapi is upgraded. The workflow also captures the actual CMS lockfile and dependency audit for review (report only while the dependency graph is being pinned). Do not deploy before security review and reproducible CMS installation; a native Strapi admin session on the target environment is still required.
