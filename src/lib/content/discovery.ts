/** Server-only helpers shared by feeds, sitemap, metadata and search. */
import { joinBase } from '../paths.ts';
export type DiscoveryEntry = {
  path: string;
  title: string;
  description: string;
  locale: 'fr' | 'en';
  section: 'magazine' | 'learn' | 'guides' | 'blog';
  publishedAt: string;
};

export function siteOrigin(value: string | undefined, required = false): string | undefined {
  if (!value) {
    if (required) throw new Error('SITE_URL is required for a production publication');
    return undefined;
  }
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash)
    throw new Error('SITE_URL must be an HTTPS origin without a path, credentials, query or fragment');
  return url.origin;
}

// XML 1.0 disallows control characters, isolated surrogates and certain noncharacters.
export function xml(value: string): string {
  return Array.from(value).filter(c => {
    const n = c.codePointAt(0)!;
    return n === 9 || n === 10 || n === 13 || (n >= 32 && n <= 0xd7ff) ||
      (n >= 0xe000 && n <= 0xfffd) || (n >= 0x10000 && n <= 0x10ffff);
  }).join('').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
}

export function absolutePublicUrl(origin: string, path: string, base = '/'): string {
  const url = new URL(path, origin);
  if (!path.startsWith('/') || path.startsWith('//') || url.origin !== origin || url.username || url.password ||
      url.pathname.startsWith('/preview/') || url.pathname === '/preview' || url.search || url.hash)
    throw new Error('Invalid public discovery route');
  return origin + joinBase(base, url.pathname);
}

export function orderEntries(entries: DiscoveryEntry[]): DiscoveryEntry[] {
  const paths = new Set<string>();
  for (const entry of entries) {
    if (!Number.isFinite(Date.parse(entry.publishedAt))) throw new Error('Invalid publication date: '+entry.path);
    if (paths.has(entry.path)) throw new Error('Duplicate discovery route: '+entry.path);
    paths.add(entry.path);
  }
  return [...entries].sort((a,b) => Date.parse(b.publishedAt)-Date.parse(a.publishedAt) || a.path.localeCompare(b.path));
}

export function rss(origin: string, entries: DiscoveryEntry[], locale?: 'fr'|'en', base = '/'): string {
  const feed = absolutePublicUrl(origin, locale ? '/rss-'+locale+'.xml' : '/rss.xml', base);
  const items = orderEntries(entries).filter(e => !locale || e.locale === locale).slice(0,100);
  return '<?xml version="1.0" encoding="UTF-8"?>\n'+
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>'+
    '<title>Gcompi'+(locale ? ' — '+locale.toUpperCase() : '')+'</title><link>'+xml(origin+joinBase(base,'/'))+'</link>'+
    '<description>Gcompi — publications techniques</description>'+
    (locale ? '<language>'+locale+'</language>' : '')+
    '<atom:link href="'+xml(feed)+'" rel="self" type="application/rss+xml"/>'+
    items.map(e => {
      const url = xml(absolutePublicUrl(origin,e.path,base));
      return '<item><title>'+xml(e.title)+'</title><link>'+url+'</link><guid isPermaLink="true">'+url+
        '</guid><description>'+xml(e.description)+'</description><pubDate>'+new Date(e.publishedAt).toUTCString()+
        '</pubDate><category>'+xml(e.section)+'</category></item>';
    }).join('')+'</channel></rss>\n';
}

export function sitemap(origin: string, entries: DiscoveryEntry[], staticPaths: string[], base = '/'): string {
  const urls = new Set([...staticPaths,...orderEntries(entries).map(e => e.path)].map(path => absolutePublicUrl(origin,path,base)));
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
    [...urls].map(url => '<url><loc>'+xml(url)+'</loc></url>').join('')+'</urlset>\n';
}
