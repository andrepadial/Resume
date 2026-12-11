import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { read, walk, i18nElements, html } from './helpers.mjs';

const en = () => JSON.parse(read('data/en.json'));
const pt = () => JSON.parse(read('data/pt.json'));

test('en e pt têm exatamente as mesmas chaves', () => {
  assert.deepEqual(Object.keys(en()).sort(), Object.keys(pt()).sort());
});

test('nenhum valor de tradução é vazio', () => {
  for (const d of [en(), pt()]) for (const [k, v] of Object.entries(d)) assert.ok(String(v).trim(), `vazio: ${k}`);
});

test('todo data-i18n do HTML existe em en.json com texto idêntico ao do HTML', () => {
  const dict = en();
  const els = i18nElements();
  assert.ok(els.length > 40, 'esperava muitos elementos traduzíveis');
  for (const { key, text } of els) {
    assert.ok(key in dict, `chave ausente em en.json: ${key}`);
    assert.equal(text, dict[key], `texto diferente para ${key}`);
  }
});

test('toda chave de en.json é usada no HTML', () => {
  const used = new Set([...i18nElements().map((e) => e.key), ...[...html().matchAll(/data-i18n-aria="([^"]+)"/g)].map((m) => m[1])]);
  for (const k of Object.keys(en())) assert.ok(used.has(k), `chave sem uso: ${k}`);
});

test('telefone não aparece em nenhum arquivo do site (exceto o PDF)', () => {
  for (const f of walk().filter((f) => !f.endsWith('.pdf') && !/\.(webp|jpg|png)$/.test(f)))
    assert.ok(!readFileSync(f, 'utf8').includes('97683'), `telefone em ${f}`);
});
