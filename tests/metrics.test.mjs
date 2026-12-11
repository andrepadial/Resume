import test from 'node:test';
import assert from 'node:assert/strict';
import { splitMetrics } from '../public/Resume/js/metrics.js';

test('isola o indicador ▲ com faixa de valores', () => {
  const parts = splitMetrics('Migration of the platform, ▲ 30–40% performance gain.');
  assert.deepEqual(parts, [
    { text: 'Migration of the platform, ', metric: false },
    { text: '▲ 30–40%', metric: true },
    { text: ' performance gain.', metric: false },
  ]);
});

test('isola vários indicadores ▲ e ▼ na mesma frase', () => {
  const metrics = splitMetrics('Reconciliation, ▲ 70% time and ▼ 50% risk.').filter((p) => p.metric).map((p) => p.text);
  assert.deepEqual(metrics, ['▲ 70%', '▼ 50%']);
});

test('texto sem indicador volta inteiro e sem destaque', () => {
  const text = 'Production support for 100+ systems and R$100M per month.';
  assert.deepEqual(splitMetrics(text), [{ text, metric: false }]);
});

test('a junção das partes reproduz o texto original', () => {
  const text = 'Led migration, ▲ 70% gain; risk ▼ 40% lower, 99%+ uptime.';
  assert.equal(splitMetrics(text).map((p) => p.text).join(''), text);
});
