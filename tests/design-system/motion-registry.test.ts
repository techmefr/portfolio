import {test} from 'node:test';
import assert from 'node:assert/strict';
import {motionRegistry,motifCells,motionById,type Motif} from '../../src/lib/design-system/motion-registry.ts';
test('exactly 23 distinct references with explicit prototype scope',()=>{
 const ids=motionRegistry.map(e=>e.id);
 assert.deepEqual(ids, 'pixel-feature-card recap-card contact-card liquid-card flux-card particle-card search-modal message-composer blur-accordion liquid-tabs sidebar-nav fuse-button hold-to-confirm bell-toggle toast-stack pixel-scroll pixel-blast depth-carousel duo-flip project-index ribbon-gallery deploy-streak growth-stream'.split(' '));
 assert.equal(new Set(ids).size,23);
 for(const entry of motionRegistry){assert.equal(motionById(entry.id),entry);assert.equal(entry.status,'prototype');assert.deepEqual(entry.targets,['astro']);assert.ok(entry.fallback);}
});
test('motifs deterministic, distinct and bounded',()=>{
 const kinds:Motif[]=['pixel','flux','particle','liquid','blast'];
 const outputs=kinds.map(kind=>{
   const cells=motifCells(kind);
   assert.equal(cells.length,288);assert.deepEqual(cells,motifCells(kind));
   for(const c of cells){assert.ok(c.x>=4&&c.x<=188&&c.y>=4&&c.y<=92);assert.ok(c.opacity>=.04&&c.opacity<=1);}
   return JSON.stringify(cells);
 });
 assert.equal(new Set(outputs).size,kinds.length);
 assert.throws(()=>motifCells('pixel',0,10),RangeError);
 assert.throws(()=>motifCells('pixel',10,1.5),RangeError);
 assert.throws(()=>motifCells('pixel',100,100),RangeError);
});
