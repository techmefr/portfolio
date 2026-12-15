# Editorial publishing (initial text-only implementation)

Configure French (fr) and English (en) locales in Strapi. Create an Article, choose Magazine, Guide or Note, fill title, slug, description and body, then publish the intended locale. Drafts are not requested by the frontend.

For a trusted build environment set CMS_URL and CMS_READ_TOKEN (custom read-only token). Set SITE_URL to the canonical HTTPS origin and CMS_REQUIRED=true in the production build to prevent an accidental empty build. Run npm ci and npm run build. Never expose the token via PUBLIC_ variables or commit it.

Routes: /magazine/fr/slug/, /learn/fr/slug/, /guides/fr/slug/ and equivalent English paths. Existing Markdown blog and log remain unchanged. Without CMS configuration the new indexes are empty; this supports offline development.

Text, headings, lists, quotes, code and safe links are supported. Inline images are deliberately rejected until a public media pipeline is implemented; cover images are not rendered yet. A local authenticated publication worker is described in [publishing.md](publishing.md). Protected draft preview and production hosting remain unconfigured. A successful build must precede deployment; retain the previous deployment if a build fails.

## Discovery

The production build generates /rss.xml, /rss-fr.xml, /rss-en.xml and /sitemap.xml when SITE_URL is set, and /search/ from published CMS entries and non-draft Markdown blog posts. XML values are escaped; seeded preview entries and drafts are excluded. The search list is readable without JS; a small native script filters title, description and section. Existing /log remains reachable but its entries lack permanent detail routes and are not syndicated individually. No feed is generated without SITE_URL in an offline build. Canonical and RSS autodiscovery links are added to the main site layout. English articles set the page language. The production static publisher removes /preview/ from the release. No website is published by these changes.
