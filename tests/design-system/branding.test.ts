import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// The small icon files must have their declared actual dimensions.
for (const [file, size] of [['favicon-16.png', 16], ['favicon-18.png', 18], ['favicon-32.png', 32], ['octopussy-icon.png', 72]] as const) {
  test(`branding: ${file} has ${size} × ${size} pixels`, () => {
    const png = readFileSync(new URL(`../../public/branding/${file}`, import.meta.url));
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  });
}
