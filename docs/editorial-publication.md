# Editorial publishing (initial text-only implementation)

Configure French (fr) and English (en) locales in Strapi. Create an Article, choose Magazine, Guide or Note, fill title, slug, description and body, then publish the intended locale. Drafts are not requested by the frontend.

For a trusted build environment set CMS_URL and CMS_READ_TOKEN (custom read-only token). Set CMS_REQUIRED=true in the production build to prevent an accidental empty build. Run npm ci and npm run build. Never expose the token via PUBLIC_ variables or commit it.

Routes: /magazine/fr/slug/, /learn/fr/slug/, /guides/fr/slug/ and equivalent English paths. Existing Markdown blog and log remain unchanged. Without CMS configuration the new indexes are empty; this supports offline development.

Text, headings, lists, quotes, code and safe links are supported. Inline images are deliberately rejected until a public media pipeline is implemented; cover images are not rendered yet. No automatic publishing, protected draft preview or production hosting is configured by this change. A successful build must precede deployment; retain the previous deployment if a build fails.
