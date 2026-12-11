import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './helpers.mjs';

const page = read('index.html');
const strip = page.match(/<ol class="career-strip"[\s\S]*?<\/ol>/)?.[0] ?? '';

test('a faixa de carreira tem uma entrada por emprego, na ordem do tempo', () => {
  const ids = [...strip.matchAll(/href="#(job-[a-z]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['job-original', 'job-crefisa', 'job-rendimento', 'job-daycoval', 'job-modal', 'job-sofisa', 'job-asa']);
});

test('cada entrada aponta para um emprego que existe na página', () => {
  for (const [, id] of strip.matchAll(/href="#(job-[a-z]+)"/g)) {
    assert.match(page, new RegExp(`<details class="job" id="${id}"`));
  }
});

test('a largura de cada trecho é proporcional aos meses de cada emprego', () => {
  const weights = [...strip.matchAll(/--m:(\d+)/g)].map((m) => Number(m[1]));
  assert.deepEqual(weights, [84, 12, 22, 12, 37, 27, 6]);
});

test('há botão de baixar o CV no cabeçalho e controle de abrir e fechar tudo', () => {
  assert.match(page, /<header[\s\S]*class="btn header-cv"[\s\S]*<\/header>/);
  assert.match(page, /id="toggle-jobs"/);
});

test('os novos textos existem nos dois idiomas', () => {
  for (const lang of ['en', 'pt']) {
    const d = JSON.parse(read(`data/${lang}.json`));
    for (const k of ['career.aria', 'exp.open', 'exp.close', 'ui.cv.short']) assert.ok(d[k], `${lang}:${k}`);
  }
});
