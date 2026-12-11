import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const ROOT = new URL('../public/Resume/', import.meta.url).pathname;
export const read = (p) => readFileSync(join(ROOT, p), 'utf8');
export const html = () => read('index.html');

export function walk(dir = ROOT) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

export function i18nElements(source = html()) {
  const out = [];
  const re = /<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(source))) out.push({ key: m[2], text: decode(m[3]).replace(/\s+/g, ' ').trim() });
  return out;
}
