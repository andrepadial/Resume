import test from 'node:test';
import assert from 'node:assert/strict';
import { html } from './helpers.mjs';

const page = html();

test('meta description existe e tem até 160 caracteres', () => {
  const d = page.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(d, 'sem meta description');
  assert.ok(d.length <= 160, `${d.length} caracteres`);
});

test('canonical aponta para a URL final', () => {
  assert.match(page, /<link rel="canonical" href="https:\/\/www\.andrepadial\.com\/Resume\/">/);
});

test('Open Graph completo, com imagem absoluta', () => {
  for (const p of ['og:title', 'og:description', 'og:type', 'og:url', 'og:image'])
    assert.match(page, new RegExp(`<meta property="${p}" content="[^"]+"`), p);
  assert.match(page, /<meta property="og:image" content="https:\/\/www\.andrepadial\.com\/Resume\/assets\/img\/andre\.jpg"/);
});

test('JSON-LD é Person válido, sem e-mail nem telefone', () => {
  const raw = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(raw, 'sem JSON-LD');
  const ld = JSON.parse(raw);
  assert.equal(ld['@type'], 'Person');
  assert.equal(ld.name, 'André Padial');
  assert.ok(!('email' in ld) && !('telephone' in ld));
  assert.ok(ld.sameAs.includes('https://www.linkedin.com/in/andr%C3%A9-padial-1507a312'));
  assert.equal(ld.worksFor.name, 'ASA');
});

test('há exatamente um h1 e os títulos de seção são h2', () => {
  assert.equal((page.match(/<h1[ >]/g) || []).length, 1);
  assert.equal((page.match(/<h2[ >]/g) || []).length, 5);
});

test('imagens têm alt (decorativas com alt vazio)', () => {
  for (const m of page.matchAll(/<img\b[^>]*>/g)) assert.match(m[0], /\balt="/);
});
