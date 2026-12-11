import assert from 'node:assert/strict';
import test from 'node:test';
import { upsellTitle } from './experiments';

test('la variante A invita a sumar el café al kit', () => {
  assert.equal(upsellTitle('a', 'Papayo · Competencia'), 'Más café para estrenar la máquina');
});

test('la variante B usa la formulación con el kit', () => {
  assert.equal(upsellTitle('b', 'Papayo · Competencia'), 'Un café más para tu ritual de la mañana');
});
