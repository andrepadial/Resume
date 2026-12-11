import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { html, walk, ROOT } from './helpers.mjs';
import { decodeEmail, whatsappLink } from '../public/Resume/js/contact.js';

const EMAIL = 'andre.padial@gmail.com';
const page = html();
const textFiles = () => walk().filter((f) => !/\.(pdf|webp|jpg|png)$/.test(f));

test('decodeEmail decodifica base64 simples', () => {
  assert.equal(decodeEmail(btoa('a@b.c')), 'a@b.c');
});

test('o botão de revelar traz o e-mail só em base64 e ele decodifica para o e-mail do CV', () => {
  const b64 = page.match(/<button[^>]*id="reveal-email"[^>]*data-e="([^"]+)"/)?.[1];
  assert.ok(b64, 'sem #reveal-email com data-e');
  assert.equal(decodeEmail(b64), EMAIL);
});

test('nenhum arquivo de texto do site contém o e-mail ou o telefone em claro, nem mailto', () => {
  for (const f of textFiles()) {
    const s = readFileSync(f, 'utf8');
    assert.ok(!s.includes(EMAIL), `e-mail em ${f}`);
    assert.ok(!s.includes('97683'), `telefone em ${f}`);
    assert.ok(!/mailto:/i.test(s) || f.endsWith('contact.js'), `mailto estático em ${f}`);
  }
});

test('LinkedIn aponta para o perfil do CV, com é codificado e rel seguro', () => {
  const a = page.match(/<a[^>]*href="(https:\/\/www\.linkedin\.com[^"]*)"[^>]*>/);
  assert.ok(a, 'sem link do LinkedIn');
  assert.equal(a[1], 'https://www.linkedin.com/in/andr%C3%A9-padial-1507a312');
  assert.match(a[0], /rel="noopener noreferrer"/);
});

test('há link de download do PDF e o arquivo é um PDF', () => {
  assert.match(page, /<a[^>]*href="\.\/assets\/cv\/Padial_Resume_2027_V1\.pdf"[^>]*download/);
  const buf = readFileSync(ROOT + 'assets/cv/Padial_Resume_2027_V1.pdf');
  assert.equal(buf.subarray(0, 4).toString(), '%PDF');
  assert.ok(statSync(ROOT + 'assets/cv/Padial_Resume_2027_V1.pdf').size < 500_000);
});

test('o rodapé existe', () => {
  assert.match(page, /<footer[^>]*>[\s\S]*data-i18n="footer"/);
});

test('WhatsApp: o número vem só em base64 no botão e vira link wa.me com o número do CV', () => {
  const b64 = page.match(/<button[^>]*id="reveal-whatsapp"[^>]*data-p="([^"]+)"/)?.[1];
  assert.ok(b64, 'sem #reveal-whatsapp com data-p');
  const { href, text } = whatsappLink(b64);
  assert.equal(text, '+55 11 97683-8742');
  assert.equal(href, 'https://wa.me/5511976838742');
});

test('o rótulo do WhatsApp existe nos dois idiomas', () => {
  for (const lang of ['en', 'pt']) {
    const d = JSON.parse(readFileSync(ROOT + `data/${lang}.json`, 'utf8'));
    assert.ok(d['contact.whatsapp'], lang);
  }
});
