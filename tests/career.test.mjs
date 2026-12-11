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

test('cada barra fica na posição real do emprego (início e duração em meses desde 01/2010)', () => {
  const rows = [...strip.matchAll(/--s:(\d+);--d:(\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.deepEqual(rows, [[4, 84], [87, 13], [100, 22], [121, 13], [133, 38], [170, 28], [197, 7]]);
});

test('toda entrada mostra o período completo, com mês e ano de início e fim', () => {
  const dates = [...strip.matchAll(/<span class="cs-dates">([\s\S]*?)<\/span><\/span>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  assert.equal(dates.length, 7);
  for (const d of dates) assert.match(d, /^\d{2}\/\d{4} – (\d{2}\/\d{4}|Present)$/);
});

test('o eixo de anos existe e é decorativo', () => {
  assert.match(page, /<div class="career-axis" aria-hidden="true">[\s\S]*2010[\s\S]*2026/);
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
