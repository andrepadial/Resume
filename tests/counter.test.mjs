import test from 'node:test';
import assert from 'node:assert/strict';
import { formatCounter } from '../public/Resume/js/counter.js';

test('no fim da animação mostra o valor final com o sufixo', () => {
  assert.equal(formatCounter(100, '+', 1), '100+');
});
test('na metade mostra metade do valor', () => {
  assert.equal(formatCounter(150, '+', 0.5), '75+');
});
test('progresso acima de 1 não passa do valor final', () => {
  assert.equal(formatCounter(99, '%+', 3), '99%+');
});
test('progresso negativo mostra zero', () => {
  assert.equal(formatCounter(100, '+', -1), '0+');
});
