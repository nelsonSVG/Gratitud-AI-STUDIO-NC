import test from 'node:test';
import assert from 'node:assert/strict';
import { copyTextToClipboard } from './clipboard';

test('copyTextToClipboard nunca rechaza cuando no hay portapapeles disponible', async () => {
  const result = await copyTextToClipboard('texto de prueba');
  assert.equal(typeof result, 'boolean');
});
