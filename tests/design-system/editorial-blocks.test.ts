import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderBlocks,safeLink} from '../../src/lib/content/blocks.ts';
test('escapes text and link attributes',()=>{
 assert.equal(renderBlocks([{type:'paragraph',children:[{type:'text',text:'<script>&',bold:true}]}]),'<p><strong>&lt;script&gt;&amp;</strong></p>');
 assert.equal(renderBlocks([{type:'link',url:'https://example.com/?x="',children:[{type:'text',text:'link'}]}]),'<a href="https://example.com/?x=&quot;">link</a>');
});
test('rejects dangerous URLs',()=>{for(const url of ['javascript:alert(1)','data:text/html,x','//evil.test','/\\evil.test',' https://example.com'])assert.equal(safeLink(url),null);});
test('preserves heading hierarchy and fails on unsupported media',()=>{
 assert.equal(renderBlocks([{type:'heading',level:1,children:[{type:'text',text:'Title'}]}]),'<h2>Title</h2>');
 assert.throws(()=>renderBlocks([{type:'image'}]),/image pipeline/);
});
