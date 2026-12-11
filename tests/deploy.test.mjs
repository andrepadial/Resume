import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('vercel.json serve a pasta public, onde o site vive em /Resume/', () => {
  const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.equal(cfg.outputDirectory, 'public');
  assert.equal(cfg.buildCommand, null);
});
