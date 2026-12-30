// Runs only against a fresh, disposable local Strapi/PostgreSQL CI instance.
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {readFile,access} from 'node:fs/promises';
import {fetchPublishedArticles} from '../../src/lib/content/strapi.ts';

if (process.env.GCOMPI_EPHEMERAL_CMS_TEST !== 'true') throw new Error('Disposable CMS CI instance required');
const origin='http://127.0.0.1:1337';
async function request(path,{method='GET',token,body,expected=[200,201]}={}){
 const response=await fetch(origin+path,{
  method,redirect:'error',signal:AbortSignal.timeout(15000),headers:{
    Accept:'application/json',
    ...(body===undefined?{}:{'Content-Type':'application/json'}),
    ...(token?{Authorization:'Bearer '+token}:{}),
  },...(body===undefined?{}:{body:JSON.stringify(body)}),
 });
 if(!expected.includes(response.status))throw new Error(method+' '+path+' returned '+response.status);
 return response.headers.get('content-type')?.includes('json')?await response.json():undefined;
}
const credentials={firstname:'CI',lastname:'Fixture',email:'cms-fixture@example.com',password:'Aa9!'+randomBytes(24).toString('hex')};
const registration=await request('/admin/register-admin',{method:'POST',body:credentials});
const admin=registration?.data?.token;
assert.ok(typeof admin==='string'&&admin.length>0);
console.log('::add-mask::'+admin);
const locales=await request('/i18n/locales',{token:admin});
assert.ok(Array.isArray(locales));
for(const [code,name] of [['fr','French (fr)'],['en','English (en)']]){
 if(!locales.some(locale=>locale.code===code)){
   await request('/i18n/locales',{method:'POST',token:admin,body:{name,code,isDefault:false}});
 }
}
async function createToken(name,permissions){
 const result=await request('/admin/api-tokens',{method:'POST',token:admin,body:{name,description:'Disposable CI',type:'custom',permissions,lifespan:null}});
 const token=result?.data?.accessKey;
 assert.ok(typeof token==='string'&&token.length>0);
 console.log('::add-mask::'+token);
 return token;
}
const write=await createToken('fixture-write',['api::article.article.create']);
const reader=await createToken('fixture-reader',['api::article.article.find','api::article.article.findOne']);

function data(locale,slug){
 return {data:{title:'CMS CI '+locale+' '+slug,description:'Temporary integration fixture',
 kind:'magazine',slug,body:[{type:'paragraph',children:[{type:'text',text:'CI fixture — not editorial content'}]}]}};
}
const fr=await request('/api/articles?locale=fr&status=published',{method:'POST',token:write,body:data('fr','live-fr')});
const en=await request('/api/articles?locale=en&status=published',{method:'POST',token:write,body:data('en','live-en')});
const draft=await request('/api/articles?locale=fr&status=draft',{method:'POST',token:write,body:data('fr','live-draft')});
assert.ok(fr?.data?.publishedAt&&en?.data?.publishedAt);
assert.equal(draft?.data?.publishedAt,null);
assert.ok(draft?.data?.documentId);
const implicit=await request('/api/articles?locale=fr',{token:reader});
assert.deepEqual(implicit.data.map(a=>a.slug),['live-fr']);
await request('/api/articles?status=draft&locale=fr',{token:reader,expected:[403]});
await request('/api/articles/'+draft.data.documentId+'?status=draft&locale=fr',{token:reader,expected:[403]});
await request('/api/articles?locale=fr',{token:reader,method:'POST',body:data('fr','should-fail'),expected:[401,403]});
await request('/api/categories',{token:reader,expected:[401,403]});
await request('/api/articles?locale=fr',{expected:[401,403]});
const french=await fetchPublishedArticles({url:origin,token:reader,locale:'fr'});
const english=await fetchPublishedArticles({url:origin,token:reader,locale:'en'});
assert.deepEqual(french.map(a=>a.slug),['live-fr']);
assert.deepEqual(english.map(a=>a.slug),['live-en']);

// Build real static pages using the same read-only credentials. No artifact
// includes these synthetic contents; the entire DB is removed by the CI job.
async function build(){
 const child=spawn('npm',['run','build'],{stdio:'inherit',env:{...process.env,
  CMS_URL:origin,CMS_READ_TOKEN:reader,CMS_REQUIRED:'true',SITE_URL:'https://cms-ci.example.test'}});
 const [code]=await once(child,'exit');
 assert.equal(code,0);
}
await build();
for(const [locale,slug] of [['fr','live-fr'],['en','live-en']]){
 const html=await readFile('dist/magazine/'+locale+'/'+slug+'/index.html','utf8');
 assert.ok(html.includes('CMS CI '+locale+' '+slug));
 assert.ok(!html.includes(reader));
}
await assert.rejects(access('dist/magazine/fr/live-draft/index.html'));
const rss=await readFile('dist/rss.xml','utf8');
assert.ok(rss.includes('/live-fr/')&&rss.includes('/live-en/')&&!rss.includes('/live-draft/'));
const manager='/content-manager/collection-types/api::article.article/';
await request(manager+fr.data.documentId+'/actions/unpublish?locale=fr',{method:'POST',token:admin,body:{}});
await request(manager+en.data.documentId+'?locale=en',{method:'DELETE',token:admin,expected:[200,204]});
assert.deepEqual(await fetchPublishedArticles({url:origin,token:reader,locale:'fr'}),[]);
assert.deepEqual(await fetchPublishedArticles({url:origin,token:reader,locale:'en'}),[]);
await build();
for(const [locale,slug] of [['fr','live-fr'],['en','live-en']]){
 await assert.rejects(access('dist/magazine/'+locale+'/'+slug+'/index.html'));
 for(const page of ['rss.xml','sitemap.xml','search/index.html'])assert.ok(!(await readFile('dist/'+page,'utf8')).includes('/'+slug+'/'));
}
console.log('Live CMS: published FR/EN, inaccessible drafts and least-privilege token, static build, unpublish and delete verified.');
