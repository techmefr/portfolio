/** Build-time client. Never import from a browser script. */
export type EditorialKind='magazine'|'guide'|'note';
export type EditorialArticle={documentId:string;title:string;slug:string;description:string;kind:EditorialKind;locale:string;publishedAt:string;body:unknown[]};
function normalize(value:unknown):EditorialArticle{
 if(!value||typeof value!=='object')throw new Error('Invalid article');
 const a=value as Record<string,unknown>;
 for(const key of ['documentId','title','slug','description','locale','publishedAt'] as const){if(typeof a[key]!=='string'||!a[key])throw new Error('Missing article '+key);}
 if(!['magazine','guide','note'].includes(String(a.kind))||!Array.isArray(a.body)||!Number.isFinite(Date.parse(String(a.publishedAt)))||!/^[-a-zA-Z0-9_]+$/.test(String(a.slug)))throw new Error('Invalid article content');
 return a as unknown as EditorialArticle;
}
export async function fetchPublishedArticles(config:{url:string;token:string;locale:string},fetcher:typeof fetch=fetch):Promise<EditorialArticle[]>{
 if(!config.token)throw new Error('CMS token required');
 const base=new URL(config.url);
 if(!['http:','https:'].includes(base.protocol)||base.username||base.password)throw new Error('Invalid CMS URL');
 const result:EditorialArticle[]=[];const seen=new Set<string>();
 for(let page=1;page<=100;page++){
  const url=new URL('/api/articles',base);url.searchParams.set('status','published');url.searchParams.set('locale',config.locale);url.searchParams.set('pagination[page]',String(page));url.searchParams.set('pagination[pageSize]','100');url.searchParams.set('sort[0]','publishedAt:desc');url.searchParams.set('sort[1]','documentId:asc');
  const response=await fetcher(url,{headers:{Authorization:'Bearer '+config.token,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error('CMS request failed: '+response.status);
  const payload=await response.json() as {data?:unknown[];meta?:{pagination?:{pageCount?:number}}};
  if(!Array.isArray(payload.data))throw new Error('Invalid CMS response');
  const count=payload.meta?.pagination?.pageCount;
  if(typeof count!=='number'||!Number.isInteger(count)||count<0||count>100)throw new Error('Invalid CMS pagination');
  for(const raw of payload.data){const a=normalize(raw);if(a.locale!==config.locale||seen.has(a.documentId))throw new Error('Unexpected CMS locale or duplicate document');seen.add(a.documentId);result.push(a);}
  if(page>=count)return result;
 }
 throw new Error('CMS pagination limit exceeded');
}
