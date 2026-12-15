import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,readlink,rm,symlink} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
test('atomic release switch preserves previous release and rejects missing homepage',async()=>{
 const base=await mkdtemp(join(tmpdir(),'gcompi-publish-'));
 try{
 const source=join(base,'build'),root=join(base,'site');await mkdir(source);
 const publish=()=>spawnSync(process.execPath,['scripts/publish-static.mjs',source,root],{encoding:'utf8'});
 assert.notEqual(publish().status,0);
 await writeFile(join(source,'index.html'),'first');assert.equal(publish().status,0);
 const old=await readlink(join(root,'current'));assert.equal(await readFile(join(root,'current','index.html'),'utf8'),'first');
 await writeFile(join(source,'index.html'),'second');assert.equal(publish().status,0);
 assert.equal(await readFile(join(root,'current','index.html'),'utf8'),'second');
 assert.equal(await readFile(join(root,old,'index.html'),'utf8'),'first');
 await rm(join(source,'index.html'));assert.notEqual(publish().status,0);
 assert.equal(await readFile(join(root,'current','index.html'),'utf8'),'second');
 }finally{await rm(base,{recursive:true,force:true});}
});

test('production release excludes the visual preview and rejects symlinks',async()=>{
 const base=await mkdtemp(join(tmpdir(),'gcompi-publish-'));
 try{
 const source=join(base,'build'),root=join(base,'site');await mkdir(source);
 await writeFile(join(source,'index.html'),'real');
 await mkdir(join(source,'preview'));await writeFile(join(source,'preview','index.html'),'synthetic');
 const publish=()=>spawnSync(process.execPath,['scripts/publish-static.mjs',source,root],{encoding:'utf8'});
 assert.equal(publish().status,0);
 await assert.rejects(readFile(join(root,'current','preview','index.html')));
 const previous=await readlink(join(root,'current'));
 await writeFile(join(base,'secret'),'not public');
 await symlink(join(base,'secret'),join(source,'leak.txt'));
 assert.notEqual(publish().status,0);
 assert.equal(await readlink(join(root,'current')),previous);
 await assert.rejects(readFile(join(root,'current','leak.txt')));
 }finally{await rm(base,{recursive:true,force:true});}
});
