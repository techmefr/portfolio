import { mkdir, cp, rename, readlink, stat, rm, symlink } from 'node:fs/promises';
import { resolve, dirname, join, relative } from 'node:path';
import { randomUUID } from 'node:crypto';
// Run only after a successful build. Keep the previous release for manual rollback.
const source=resolve(process.argv[2]??'dist');
const root=resolve(process.argv[3]??'');
if(!process.argv[3]||root==='/'||root===source||relative(source,root).startsWith('..')===false||relative(root,source).startsWith('..')===false)throw new Error('Provide separate source and deployment directories');
if(!(await stat(join(source,'index.html'))).isFile())throw new Error('Missing built homepage');
const releases=join(root,'releases');await mkdir(releases,{recursive:true});
const id=new Date().toISOString().replace(/[:.]/g,'-')+'-'+randomUUID();
const stage=join(releases,'.'+id),release=join(releases,id),temp=join(root,'.current-'+id),current=join(root,'current');
try{
 await cp(source,stage,{recursive:true,errorOnExist:true,force:false});
 await rename(stage,release);
 let old;try{old=await readlink(current)}catch(e){if(e.code!=='ENOENT')throw e;}
 await symlink(relative(root,release),temp,'dir');
 await rename(temp,current);
 console.log(JSON.stringify({release:id,previous:old??null}));
}catch(e){await rm(stage,{recursive:true,force:true});await rm(temp,{force:true});throw e;}
