import type { APIRoute, GetStaticPaths } from 'astro';
import { rss, sitemap, siteOrigin } from '../lib/content/discovery';
import { getDiscoveryEntries } from '../lib/content/discovery-source';

export const getStaticPaths: GetStaticPaths = () => {
  const origin = siteOrigin(import.meta.env.SITE_URL, import.meta.env.CMS_REQUIRED === 'true');
  if (!origin) return [];
  return ['rss','rss-fr','rss-en','sitemap'].map(document => ({params:{document},props:{origin}}));
};

export const GET: APIRoute = async ({ params, props }) => {
  const origin = props.origin as string;
  const entries = await getDiscoveryEntries();
  const isSitemap = params.document === 'sitemap';
  const content = isSitemap
    ? sitemap(origin, entries, ['/','/blog/','/log/','/demos/','/magazine/','/learn/','/guides/','/search/'], import.meta.env.BASE_URL)
    : rss(origin, entries, params.document === 'rss-fr' ? 'fr' : params.document === 'rss-en' ? 'en' : undefined, import.meta.env.BASE_URL);
  return new Response(content,{headers:{'Content-Type':isSitemap?'application/xml; charset=utf-8':'application/rss+xml; charset=utf-8'}});
};
