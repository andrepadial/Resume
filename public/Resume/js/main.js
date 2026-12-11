import { pickInitialLang, getStoredLang, setLang } from './i18n.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* modo privado: a escolha vale só nesta visita */
  }
}

/* Idioma */
function markLang(lang) {
  for (const b of $$('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
}
async function applyLang(lang) {
  try {
    await setLang(lang);
    markLang(lang);
  } catch (err) {
    console.error(err);
  }
}
for (const b of $$('[data-lang]')) b.addEventListener('click', () => applyLang(b.dataset.lang));
const initial = pickInitialLang(getStoredLang(), navigator.language);
if (initial !== 'en') applyLang(initial);

/* Tema */
const root = document.documentElement;
$('#theme-toggle')?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  safeSet('theme', next);
});

/* Menu hambúrguer */
const toggle = $('#menu-toggle');
const nav = $('#site-nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
for (const a of $$('a', nav)) a.addEventListener('click', () => setMenu(false));
document.addEventListener('click', (e) => {
  if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});
