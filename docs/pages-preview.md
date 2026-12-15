# Seeded Pages preview

The workflow publishes only the isolated /preview/ routes and directly referenced compiled assets. No CMS credentials, existing blog pages, or CMS content are included in the exported artifact. Seed data lives in src/lib/preview/content.ts. The project base is /portfolio/; the root redirects to the preview.

Repository visibility remains private. GitHub Pages can expose the generated preview publicly even when the source repository is private; noindex is not authentication. Enable only if that exposure is acceptable.

In repository Settings > Pages, choose GitHub Actions as the publishing source. Private repository Pages requires an eligible GitHub plan. Pushes and pull requests only build artifacts. To publish the synthetic preview, manually run Seeded GitHub Pages preview on main and explicitly set publish_preview to true after approval. Noindex is not a security boundary. The expected URL is https://techmefr.github.io/portfolio/preview/ (verify the actual deployment environment URL before sharing). If Pages is unavailable, download seeded-pages-preview from the successful build job and serve it under /portfolio/ using a local HTTP server.

This is a French visual prototype with synthetic articles, not the production site or a database seed. No changes are made to Strapi.
