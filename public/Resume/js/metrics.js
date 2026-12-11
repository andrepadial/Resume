const METRIC = /[▲▼]\s?\d[\d.,–-]*\s?%/g;

export function splitMetrics(text) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(METRIC)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index), metric: false });
    parts.push({ text: m[0], metric: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), metric: false });
  return parts.length ? parts : [{ text, metric: false }];
}

export function decorateMetrics(root = document) {
  for (const li of root.querySelectorAll('.job-bullets li, .highlights li')) {
    const text = li.textContent;
    const parts = splitMetrics(text);
    if (!parts.some((p) => p.metric)) continue;
    li.textContent = '';
    for (const p of parts) {
      if (p.metric) {
        const span = document.createElement('span');
        span.className = 'metric';
        span.textContent = p.text;
        li.append(span);
      } else {
        li.append(p.text);
      }
    }
  }
}
