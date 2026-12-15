import { mkdir, cp, rename, readlink, lstat, readdir, rm, symlink } from 'node:fs/promises';
import { resolve, join, relative, isAbsolute, sep } from 'node:path';
import { randomUUID } from 'node:crypto';
// Run only after a successful build. Keep the previous release for manual rollback.
const source=resolve(process.argv[2]??'dist');
const root=resolve(process.argv[3]??'');
const contains=(parent,child)=>{
 const path=relative(parent,child);
 return path===''||(!isAbsolute(path)&&path!=='..'&&!path.startsWith('..'+sep));
};
if(!process.argv[3]||root==='/'||contains(source,root)||contains(root,source))throw new Error('Provide separate source and deployment directories');
if(!(await lstat(source)).isDirectory()||!(await lstat(join(source,'index.html'))).isFile())throw new Error('Missing built homepage');
const preview=join(source,'preview');
// A seeded visual prototype is never eligible for a real static release.
async function validate(path){
 if(path===preview)return;
 const info=await lstat(path);
 if(info.isDirectory()){for(const name of await readdir(path))await validate(join(path,name));}
 else if(!info.isFile())throw new Error('Unexpected non-regular build output: '+relative(source,path));
}
await validate(source);
const releases=join(root,'releases');await mkdir(releases,{recursive:true});
const id=new Date().toISOString().replace(/[:.]/g,'-')+'-'+randomUUID();
const stage=join(releases,'.'+id),release=join(releases,id),temp=join(root,'.current-'+id),current=join(root,'current');
try{
 await cp(source,stage,{recursive:true,errorOnExist:true,force:false,filter:path=>path!==preview});
 await rename(stage,release);
 let old;try{old=await readlink(current)}catch(e){if(e.code!=='ENOENT')throw e;}
 await symlink(relative(root,release),temp,'dir');
 await rename(temp,current);
 console.log(JSON.stringify({release:id,previous:old??null}));
}catch(e){await rm(stage,{recursive:true,force:true});await rm(temp,{force:true});throw e;}
