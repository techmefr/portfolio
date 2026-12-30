import { joinBase } from '../paths.ts';
// Render a deliberately limited Strapi Blocks subset. Escape every text node.
const escape = (s:string) => s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function safeLink(value:unknown):string|null {
 if(typeof value!=='string'||/[\\\u0000-\u0020\u007f]/.test(value))return null;
 if(value.startsWith('/')&&!value.startsWith('//'))return value;
 if(value.startsWith('#'))return value;
 try { const u=new URL(value);return ['https:','http:','mailto:'].includes(u.protocol)&&!u.username&&!u.password?value:null; } catch{return null;}
}
export function renderBlocks(nodes:unknown[],depth=0,base='/'):string {
 if(depth>32)throw new Error('Editorial block nesting limit exceeded');
 return nodes.map(raw=>{
  if(!raw||typeof raw!=='object')return '';
  const n=raw as Record<string,unknown>;
  const children=()=>renderBlocks(Array.isArray(n.children)?n.children:[],depth+1,base);
  if(n.type==='text'){
   let s=escape(typeof n.text==='string'?n.text:'');
   for(const [key,tag] of [['bold','strong'],['italic','em'],['underline','u'],['strikethrough','s'],['code','code']])if(n[key]===true)s='<'+tag+'>'+s+'</'+tag+'>';
   return s;
  }
  if(n.type==='link'){const url=safeLink(n.url);return url?'<a href="'+escape(joinBase(base,url))+'">'+children()+'</a>':children();}
  if(n.type==='heading'){const level=typeof n.level==='number'&&Number.isInteger(n.level)?Math.min(6,Math.max(2,n.level)):2;return '<h'+level+'>'+children()+'</h'+level+'>';}
  if(n.type==='list'){const tag=n.format==='ordered'?'ol':'ul';return '<'+tag+'>'+children()+'</'+tag+'>';}
  if(n.type==='code')return '<pre><code>'+children()+'</code></pre>';
  const tags:Record<string,string>={paragraph:'p',quote:'blockquote','list-item':'li'};
  const tag=typeof n.type==='string'&&Object.hasOwn(tags,n.type)?tags[n.type]:null;
  if(tag)return '<'+tag+'>'+children()+'</'+tag+'>';
  // Media needs an explicit public asset pipeline; never expose internal CMS URLs.
  if(n.type==='image')throw new Error('Editorial image pipeline not configured');
  throw new Error('Unsupported editorial block: '+String(n.type));
 }).join('');
}
