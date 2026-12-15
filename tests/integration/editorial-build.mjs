// CI-only fixture, never deployed. Exercise the real Astro build against a
// Strapi 5-shaped REST response and validate the generated public surface.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { readFile, access } from 'node:fs/promises';
import { once } from 'node:events';
import assert from 'node:assert/strict';
import { parse } from 'parse5';
const description='A "quoted" <script>fixture</script> & text';
function elements(node, tag){return [...(node.tagName===tag?[node]:[]),...(node.childNodes??[]).flatMap(child=>elements(child,tag))];}

const token='fixture-only-not-a-real-credential';
const origin='https://portfolio.example.test';
const calls=[];
const record=locale=>({
 documentId:'fixture-'+locale, title: locale==='fr'?'Fixture FR & test':'Fixture EN & test',
 slug:'ci-fixture-'+locale, description,
 kind:'magazine', locale, publishedAt:'2026-01-01T00:00:00Z',
 body:[{type:'paragraph',children:[{type:'text',text:'& <unsafe> CI fixture'}]}],
});
const server=createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const locale=url.searchParams.get('locale');
 if(url.pathname!=='/api/articles'||req.headers.authorization!=='Bearer '+token||
   url.searchParams.get('status')!=='published'||!['fr','en'].includes(locale)){
   res.writeHead(401);res.end();return;
 }
 calls.push(locale);
 res.writeHead(200,{'Content-Type':'application/json'});
 res.end(JSON.stringify({data:[record(locale)],meta:{pagination:{pageCount:1}}}));
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
try {
 const address=server.address();
 const child=spawn('npm',['run','build'],{stdio:'inherit',env:{...process.env,
   SITE_URL:origin,CMS_URL:'http://127.0.0.1:'+address.port,CMS_READ_TOKEN:token,CMS_REQUIRED:'true'}});
 const [code]=await once(child,'exit');
 assert.equal(code,0,'Astro build failed');
 assert.ok(calls.includes('fr')&&calls.includes('en'),'Both locales requested');
 const output=name=>readFile('dist/'+name,'utf8');
 for(const locale of ['fr','en']){
   const html=await output('magazine/'+locale+'/ci-fixture-'+locale+'/index.html');
   assert.match(html,new RegExp('<html lang="'+locale+'"'));
   assert.ok(html.includes('Fixture '+locale.toUpperCase()+' &amp; test'));
   assert.ok(html.includes('&lt;unsafe&gt;'));
   assert.ok(!html.includes(token),'Private token must not be emitted');
   const dom=parse(html);
   const meta=elements(dom,'meta').find(node=>node.attrs.some(a=>a.name==='name'&&a.value==='description'));
   assert.equal(meta?.attrs.find(a=>a.name==='content')?.value,description,'Description stays inside the meta attribute');
   assert.ok(!elements(dom,'script').some(node=>node.childNodes?.some(child=>child.value?.includes('fixture'))),'Description must never become executable script');
   assert.ok(html.includes(origin+'/magazine/'+locale+'/ci-fixture-'+locale+'/'));
 }
 const rss=await output('rss.xml');
 assert.ok(rss.includes('Fixture FR &amp; test')&&rss.includes('Fixture EN &amp; test'));
 assert.ok(!(await output('rss-fr.xml')).includes('Fixture EN'));
 assert.ok(!(await output('rss-en.xml')).includes('Fixture FR'));
 const sitemap=await output('sitemap.xml');
 assert.ok(sitemap.includes('/magazine/fr/ci-fixture-fr/')&&sitemap.includes('/magazine/en/ci-fixture-en/'));
 assert.ok(!sitemap.includes('/preview/'));
 const search=await output('search/index.html');
 assert.ok(search.includes('/magazine/fr/ci-fixture-fr/')&&search.includes('/magazine/en/ci-fixture-en/'));
 assert.ok(!search.includes(token)&&!search.includes('web-lent'));
 await assert.rejects(access('dist/magazine/fr/draft/index.html'));
 console.log('Published FR/EN fixture build and discovery validated.');
}finally{
 await new Promise(resolve=>server.close(resolve));
}
