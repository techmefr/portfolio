import {test} from 'node:test';
import assert from 'node:assert/strict';
import {barMatrix,ringMatrix} from '../../src/lib/graphics/matrix.ts';
test('bar matrix preserves discrete maximum and zero',()=>{
 const result=barMatrix([{label:'A',value:0},{label:'B',value:12}]);
 assert.equal(result.maximum,12);
 assert.equal(result.dots.filter(d=>d.active).length,12);
});
test('bar matrix rejects negative and nonfinite values',()=>{
 assert.throws(()=>barMatrix([{label:'A',value:-1}]),RangeError);
 assert.throws(()=>barMatrix([{label:'A',value:NaN}]),RangeError);
});
test('ring endpoints and rounding',()=>{
 assert.equal(ringMatrix(0).filter(d=>d.active).length,0);
 assert.equal(ringMatrix(100).filter(d=>d.active).length,60);
 assert.equal(ringMatrix(72).filter(d=>d.active).length,43);
});
test('ring rejects invalid inputs',()=>assert.throws(()=>ringMatrix(101),RangeError));
