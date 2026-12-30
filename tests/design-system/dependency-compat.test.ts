// Regression coverage for the temporary, scoped SVGO dependency overrides.
// Remove this override only after upstream supports the patched dependencies
// and this test plus the full editorial build still pass.
import assert from 'node:assert/strict';
import test from 'node:test';
import { optimize } from 'svgo';
import { parse, parseFragment, serialize } from 'parse5';

test('SVGO optimizes SVG and resolves CSS selectors with patched dependencies', () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>.mark{fill:#f00}</style><g id="mark"><path class="mark" d="M0 0h20v20z"/></g></svg>';
  const optimized = optimize(svg, { plugins: ['preset-default', 'prefixIds'] }).data;
  assert.match(optimized, /<svg/);
  assert.match(optimized, /<path/);
  assert.match(optimized, /(fill=|fill:)/);
  const inline = optimize(svg, { plugins: ['inlineStyles', 'convertStyleToAttrs'] }).data;
  assert.match(inline, /fill="(#f00|red)"/);
});

test('parse5 supports document and fragment parsing after major upgrade', () => {
  assert.match(serialize(parse('<!doctype html><main><p>Hello &amp; goodbye</p></main>')), /Hello &amp; goodbye/);
  assert.equal(serialize(parseFragment('<p>ok</p>')), '<p>ok</p>');
});
