import { createServer } from 'node:http';
import { timingSafeEqual } from 'node:crypto';
import { spawn } from 'node:child_process';
const secret=process.env.CMS_WEBHOOK_SECRET;
if(!secret||Buffer.byteLength(secret)<32)throw new Error('CMS_WEBHOOK_SECRET must be at least 32 bytes');
const root=process.env.STATIC_DEPLOY_ROOT;
if(!root)throw new Error('STATIC_DEPLOY_ROOT required');
if(!process.env.CMS_URL||!process.env.CMS_READ_TOKEN||!process.env.SITE_URL)throw new Error('CMS build credentials and SITE_URL required');
const expected=Buffer.from('Bearer '+secret);
const events=new Set(['entry.publish','entry.unpublish','entry.delete']);
let running=false,pending=false,timer;
function run(command,args){
 return new Promise((resolve,reject)=>{
  const child=spawn(command,args,{stdio:'inherit',env:{...process.env,CMS_WEBHOOK_SECRET:'',CMS_REQUIRED:'true'}});
  child.once('error',reject);child.once('exit',code=>code===0?resolve():reject(new Error(command+' exited '+code)));
 });
}
async function drain(){
 if(running)return;running=true;
 try{
  while(pending){pending=false;try{await run('npm',['run','build']);await run(process.execPath,['scripts/publish-static.mjs','dist',root]);console.log('Publication completed');}catch(e){console.error('Publication failed; previous release retained:',e.message);}}
 }finally{running=false;}
}
const server=createServer({requestTimeout:10000,headersTimeout:5000},async(req,res)=>{
 const reply=(status,message)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({message}));};
 if(req.method!=='POST'||req.url!=='/publish'){req.resume();return reply(404,'Not found');}
 const actual=Buffer.from(typeof req.headers.authorization==='string'?req.headers.authorization:'');
 if(actual.length!==expected.length||!timingSafeEqual(actual,expected)){req.resume();return reply(401,'Unauthorized');}
 try{
  const chunks=[];let size=0;
  for await(const chunk of req){size+=chunk.length;if(size>65536){req.destroy();return;}chunks.push(chunk);}
  const body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if(!events.has(body?.event))return reply(200,'Ignored');
  pending=true;clearTimeout(timer);timer=setTimeout(()=>void drain(),1000);
  return reply(202,'Queued');
 }catch{return reply(400,'Invalid request');}
});
const port=Number(process.env.CMS_WEBHOOK_PORT??8787);
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid port');
server.listen(port,'127.0.0.1',()=>console.log('Publication listener ready on loopback'));
