import test from 'node:test';
import assert from 'node:assert/strict';
import { pickInitialLang, setLang } from '../public/Resume/js/i18n.js';

test('idioma salvo válido vence o idioma do navegador', () => {
  assert.equal(pickInitialLang('en', 'pt-BR'), 'en');
});
test('navegador pt-PT abre em pt', () => {
  assert.equal(pickInitialLang(null, 'pt-PT'), 'pt');
});
test('navegador es abre em en', () => {
  assert.equal(pickInitialLang(null, 'es'), 'en');
});
test('valor salvo inválido e navegador ausente abre em en', () => {
  assert.equal(pickInitialLang('xx', undefined), 'en');
});

function fakeRoot() {
  const els = [{ dataset: { i18n: 'a' }, textContent: 'A-en' }, { dataset: { i18n: 'b' }, textContent: 'B-en' }];
  return {
    els,
    documentElement: { lang: 'en' },
    querySelectorAll: (sel) => (sel === '[data-i18n]' ? els : []),
  };
}
const fakeFetch = (url) =>
  Promise.resolve({ ok: true, json: async () => (url.endsWith('pt.json') ? { a: 'A-pt', b: 'B-pt' } : { a: 'A-en', b: 'B-en' }) });

test('setLang troca os textos e o atributo lang do documento', async () => {
  const root = fakeRoot();
  await setLang('pt', root, { fetchFn: fakeFetch, storage: null });
  assert.deepEqual(root.els.map((e) => e.textContent), ['A-pt', 'B-pt']);
  assert.equal(root.documentElement.lang, 'pt');
});

test('setLang não quebra quando o localStorage lança erro', async () => {
  const root = fakeRoot();
  const storage = { setItem() { throw new Error('bloqueado'); } };
  await setLang('pt', root, { fetchFn: fakeFetch, storage });
  assert.equal(root.els[0].textContent, 'A-pt');
});

test('setLang grava a escolha quando o storage funciona', async () => {
  const saved = {};
  await setLang('pt', fakeRoot(), { fetchFn: fakeFetch, storage: { setItem: (k, v) => (saved[k] = v) } });
  assert.equal(saved.lang, 'pt');
});

test('chave ausente no dicionário mantém o texto atual', async () => {
  const root = fakeRoot();
  await setLang('pt', root, { fetchFn: () => Promise.resolve({ ok: true, json: async () => ({ a: 'A-pt' }) }), storage: null });
  assert.equal(root.els[1].textContent, 'B-en');
});
