import {test} from 'node:test';
import assert from 'node:assert/strict';
import {joinBase} from '../../src/lib/paths.ts';
import {rss,sitemap} from '../../src/lib/content/discovery.ts';
import {renderBlocks} from '../../src/lib/content/blocks.ts';

test('internal paths gain the base, external and fragment links stay untouched',()=>{
  assert.equal(joinBase('/','/blog'),'/blog');
  assert.equal(joinBase('/site/','/blog'),'/site/blog');
  assert.equal(joinBase('/site','/'),'/site/');
  for(const url of ['https://example.test/a','//cdn.test/a','#top','mailto:a@example.test']) assert.equal(joinBase('/site/',url),url);
});

test('feeds, sitemap and editorial links follow the base path',()=>{
  const origin='https://portfolio.example.test';
  assert.match(sitemap(origin,[],['/','/blog/'],'/site/'),/<loc>https:\/\/portfolio\.example\.test\/site\/blog\/<\/loc>/);
  assert.match(rss(origin,[],undefined,'/site/'),/href="https:\/\/portfolio\.example\.test\/site\/rss\.xml"/);
  assert.equal(renderBlocks([{type:'link',url:'/blog/',children:[{type:'text',text:'x'}]}],0,'/site/'),'<a href="/site/blog/">x</a>');
});
