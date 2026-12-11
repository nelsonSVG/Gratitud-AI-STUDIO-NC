import assert from 'node:assert/strict';
import test from 'node:test';
import { generateOrderCode } from './orders';

test('el código del pedido identifica el funnel y el día', () => {
  const code = generateOrderCode(new Date('2026-12-10T15:00:00Z'));
  assert.match(code, /^KIT-261210-[A-F0-9]{4}$/);
});
