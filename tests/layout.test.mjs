import test from 'node:test';
import assert from 'node:assert/strict';
import { html, read } from './helpers.mjs';

const page = html();

test('tem viewport, lang e título', () => {
  assert.match(page, /<meta name="viewport" content="width=device-width, initial-scale=1"/);
  assert.match(page, /<html lang="en"/);
  assert.match(page, /<title>André Padial[^<]*<\/title>/);
});

test('botão do menu hambúrguer expõe aria-controls e aria-expanded apontando para o nav', () => {
  const btn = page.match(/<button[^>]*id="menu-toggle"[^>]*>/)?.[0];
  assert.ok(btn, 'sem #menu-toggle');
  assert.match(btn, /aria-expanded="false"/);
  const target = btn.match(/aria-controls="([^"]+)"/)?.[1];
  assert.ok(target, 'sem aria-controls');
  assert.match(page, new RegExp(`<nav[^>]*id="${target}"`));
});

test('botões de idioma pt e en e botão de tema existem', () => {
  assert.match(page, /<button[^>]*data-lang="pt"/);
  assert.match(page, /<button[^>]*data-lang="en"/);
  assert.match(page, /<button[^>]*id="theme-toggle"/);
});

test('o nav tem links para as 6 seções e o link de pular conteúdo existe', () => {
  for (const id of ['about', 'highlights', 'experience', 'skills', 'education', 'contact'])
    assert.match(page, new RegExp(`<a[^>]*href="#${id}"[^>]*data-i18n="nav\\.${id}"`), `sem link para #${id}`);
  assert.match(page, /<a[^>]*class="skip"[^>]*href="#conteudo"/);
});

test('todos os caminhos de assets são relativos (funcionam em /Resume/)', () => {
  const bad = [...page.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)].map((m) => m[1]);
  assert.deepEqual(bad, []);
  assert.match(page, /href="\.\/css\/styles\.css"/);
  assert.match(page, /<script type="module" src="\.\/js\/main\.js">/);
});

test('o CSS respeita movimento reduzido, foco visível e tem os dois temas', () => {
  const css = read('css/styles.css');
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\[data-theme="dark"\]/);
  assert.match(css, /@media \(min-width: 900px\)/);
});

test('o CSS evita rolagem horizontal', () => {
  assert.match(read('css/styles.css'), /overflow-x:\s*clip|overflow-x:\s*hidden/);
});
