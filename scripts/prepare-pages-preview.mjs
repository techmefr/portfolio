import { cp, mkdir, rm, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
// Export only the explicitly seeded preview. Never copy other editorial routes.
const out = 'pages-preview';
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
await cp('dist/preview',join(out,'preview'),{recursive:true});
const assets = new Set();
const pages = [];
async function walk(dir){
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,entry.name);
  if(entry.isDirectory())await walk(path);
  else if(entry.name.endsWith('.html'))pages.push(path);
  else throw new Error('Unexpected non-HTML file in preview: '+path);
 }
}
await walk(join(out,'preview'));
if(pages.length!==36)throw new Error('Expected 36 preview pages, got '+pages.length);
for(const page of pages){
 const html=await readFile(page,'utf8');
 if(!html.includes('noindex,nofollow'))throw new Error('Missing noindex: '+page);
 for(const match of html.matchAll(/(?:src|href)=["']\/portfolio\/_astro\/([a-zA-Z0-9._-]+)["']/g)){
  if(match[1]==='.'||match[1]==='..')throw new Error('Invalid asset');
  assets.add(match[1]);
 }
}
await mkdir(join(out,'_astro'),{recursive:true});
for(const asset of assets)await cp(join('dist','_astro',asset),join(out,'_astro',asset));
// Copy only the approved public branding assets referenced by the preview layouts.
await mkdir(join(out,'branding'),{recursive:true});
for(const asset of ['favicon-16.png','favicon-18.png','favicon-32.png','octopussy-icon.png','octopussy.svg']){
 await cp(join('dist','branding',asset),join(out,'branding',asset));
}
await writeFile(join(out,'index.html'),'<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=./preview/"><title>Gcompi — Aperçu</title></head><body><a href="./preview/">Ouvrir Gcompi</a></body></html>');
await writeFile(join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
console.log('Seeded preview exported:',pages.length,'pages,',assets.size,'referenced assets');
