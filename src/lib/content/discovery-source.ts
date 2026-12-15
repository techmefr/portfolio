import { getCollection } from 'astro:content';
import { articlePath, getEditorialArticles } from './editorial';
import { orderEntries, type DiscoveryEntry } from './discovery';

/** Only the existing published sources; never import the seeded preview. */
export async function getDiscoveryEntries(): Promise<DiscoveryEntry[]> {
  const [articles, blog] = await Promise.all([
    getEditorialArticles(),
    getCollection('blog', ({data}) => !data.draft),
  ]);
  return orderEntries([
    ...articles.map((a): DiscoveryEntry => ({
      path: articlePath(a), title: a.title, description: a.description,
      locale: a.locale === 'en' ? 'en' : 'fr', publishedAt: a.publishedAt,
      section: a.kind === 'guide' ? 'guides' : a.kind === 'note' ? 'learn' : 'magazine',
    })),
    ...blog.map((a): DiscoveryEntry => ({
      path: '/blog/'+encodeURIComponent(a.id)+'/', title: a.data.title, description: a.data.excerpt,
      locale: 'fr', publishedAt: a.data.publishedAt, section: 'blog',
    })),
  ]);
}
