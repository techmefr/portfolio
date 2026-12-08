import { fetchPublishedArticles, type EditorialArticle, type EditorialKind } from './strapi';
export const sections = { magazine: 'magazine', learn: 'note', guides: 'guide' } as const satisfies Record<string, EditorialKind>;
export type Section = keyof typeof sections;
let pending: Promise<EditorialArticle[]> | undefined;
export function getEditorialArticles(): Promise<EditorialArticle[]> {
 const url = import.meta.env.CMS_URL;
 const token = import.meta.env.CMS_READ_TOKEN;
 if (!url && !token && import.meta.env.CMS_REQUIRED !== 'true') return Promise.resolve([]);
 if (!url || !token) throw new Error('CMS_URL and CMS_READ_TOKEN are required');
 return pending ??= Promise.all(['fr','en'].map(locale => fetchPublishedArticles({url,token,locale}))).then(groups => {
  const articles = groups.flat();
  const paths = new Set<string>();
  for (const article of articles) {
   const path = articlePath(article);
   if (paths.has(path)) throw new Error('Duplicate editorial route: '+path);
   paths.add(path);
  }
  return articles.sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
 });
}
export function articlePath(article: EditorialArticle): string {
 const section = article.kind === 'note' ? 'learn' : article.kind === 'guide' ? 'guides' : 'magazine';
 return '/'+section+'/'+article.locale+'/'+article.slug+'/';
}
