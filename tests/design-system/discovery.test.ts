import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rss,sitemap,siteOrigin,xml,absolutePublicUrl,orderEntries,type DiscoveryEntry} from '../../src/lib/content/discovery.ts';
const origin='https://portfolio.example.test';
const entry:DiscoveryEntry={path:'/magazine/fr/article/',title:'A & B <script>',description:'<img onerror="bad">',locale:'fr',section:'magazine',publishedAt:'2026-01-01T12:00:00Z'};

test('production requires explicit HTTPS origin; reject credentials, base paths and fragments',()=>{
  assert.equal(siteOrigin(undefined),undefined);
  assert.throws(()=>siteOrigin(undefined,true),/SITE_URL/);
  assert.equal(siteOrigin(origin+'/'),origin);
  for(const s of ['http://example.test','https://user:pass@example.test','https://example.test/path','https://example.test/?x=y','https://example.test/#x']) assert.throws(()=>siteOrigin(s));
});

test('feed escapes editorial text and filters locale without leaking preview routes',()=>{
  const en:DiscoveryEntry={...entry,path:'/magazine/en/article/',locale:'en',title:'English'};
  const fr=rss(origin,[entry,en],'fr');
  assert.match(fr,/A &amp; B &lt;script&gt;/);
  assert.match(fr,/&lt;img onerror=&quot;bad&quot;&gt;/);
  assert.doesNotMatch(fr,/<script>|<img|English/);
  assert.match(rss(origin,[entry,en]),/English/);
  assert.equal(xml('a\u0000\uD800b'), 'ab');
  for(const path of ['/preview/','/preview/x/','/a/../preview/x','//evil.test/x','/\\evil.test/x','/x?secret=1']) assert.throws(()=>absolutePublicUrl(origin,path));
  assert.throws(()=>rss(origin,[{...entry,path:'/preview/'}]));
});

test('sitemap contains real routes, deduplicates and disallows preview',()=>{
  const result=sitemap(origin,[entry],['/',entry.path]);
  assert.equal(result.split(origin+entry.path).length,2);
  assert.match(result,/<loc>https:\/\/portfolio.example.test\/</);
  assert.throws(()=>sitemap(origin,[entry],['/preview/']));
  assert.throws(()=>orderEntries([entry,entry]));
  assert.throws(()=>orderEntries([{...entry,publishedAt:'never'}]));
});
