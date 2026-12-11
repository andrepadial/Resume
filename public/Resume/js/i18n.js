const LANGS = ['pt', 'en'];

function safeStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function pickInitialLang(stored, navigatorLang) {
  if (LANGS.includes(stored)) return stored;
  return String(navigatorLang || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function getStoredLang() {
  try {
    return safeStorage()?.getItem('lang') ?? null;
  } catch {
    return null;
  }
}

export async function setLang(lang, root = document, deps = {}) {
  const fetchFn = deps.fetchFn ?? fetch;
  const storage = 'storage' in deps ? deps.storage : safeStorage();
  const res = await fetchFn(`./data/${lang}.json`);
  if (!res.ok) throw new Error(`Falha ao carregar o idioma ${lang}`);
  const dict = await res.json();

  for (const el of root.querySelectorAll('[data-i18n]')) {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  }
  for (const el of root.querySelectorAll('[data-i18n-aria]')) {
    const value = dict[el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute('aria-label', value);
  }
  root.documentElement.lang = lang;
  try {
    storage?.setItem('lang', lang);
  } catch {
    /* armazenamento bloqueado: a troca continua valendo só nesta visita */
  }
}
