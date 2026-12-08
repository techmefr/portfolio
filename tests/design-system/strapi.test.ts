import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchPublishedArticles } from '../../src/lib/content/strapi.ts';
const config={url:'https://cms.example.test',token:'test-only',locale:'fr'};
const article={documentId:'a',title:'Test fixture',slug:'test',description:'Fixture',kind:'guide',locale:'fr',publishedAt:'2026-01-01T00:00:00Z',body:[]};
test('published-only request and pagination',async()=>{
 let calls=0;
 const fetcher:typeof fetch=async(input,init)=>{
  const url=new URL(String(input));calls++;
  assert.equal(url.searchParams.get('status'),'published');
  assert.equal(url.searchParams.get('locale'),'fr');
  assert.equal(new Headers(init?.headers).get('Authorization'),'Bearer test-only');
  assert.equal(init?.redirect,'error');
  return Response.json({data:[{...article,documentId:String(calls)}],meta:{pagination:{pageCount:2}}});
 };
 assert.equal((await fetchPublishedArticles(config,fetcher)).length,2);
});
test('rejects unpublished and wrong locale records',async()=>{
 for(const data of [{...article,publishedAt:null},{...article,locale:'en'}]){
  await assert.rejects(fetchPublishedArticles(config,async()=>Response.json({data:[data],meta:{pagination:{pageCount:1}}})));
 }
});
test('fails closed on HTTP errors',async()=>{
 await assert.rejects(fetchPublishedArticles(config,async()=>new Response(null,{status:401})),/401/);
});
