import test from 'node:test';
import assert from 'node:assert/strict';
import { buildKitOrderItem } from './kit-order';
import { INITIAL_COFFEES } from './data/coffees';
import { MEDITATION_KIT } from './data/shared';
import type { MeditationKitRuntime } from './kit-client';

const kit: MeditationKitRuntime = { product: MEDITATION_KIT, productId: 'kit-db-id', priceCents: null, stockUnits: null,
  coffeeChoices: [INITIAL_COFFEES[0]], defaultCoffeeId: INITIAL_COFFEES[0].id };

test('kit request keeps seven elements and selected coffee with grind in its own bag line', () => {
  const order = buildKitOrderItem(kit, INITIAL_COFFEES[0].id, 'molido', 'espresso');
  assert.equal(order.presentation, 'Caja ritual con café de 250 g');
  assert.match(order.notes ?? '', /SAMSARA/);
  assert.match(order.notes ?? '', /Espresso/);
  assert.equal(order.quantity, 1);
  assert.notEqual(order.productId, buildKitOrderItem(kit, INITIAL_COFFEES[0].id, 'en-grano').productId);
  assert.equal(kit.product.contents.length, 7);
});

test('unavailable kit, missing coffee or non-250g coffee cannot be requested as confirmed selection', () => {
  assert.throws(() => buildKitOrderItem({ ...kit, stockUnits: 0 }, kit.defaultCoffeeId!, 'en-grano'));
  assert.throws(() => buildKitOrderItem(kit, 'not-allowed', 'en-grano'));
  assert.throws(() => buildKitOrderItem({ ...kit, coffeeChoices: [{ ...INITIAL_COFFEES[0], presentation: '150g' }] }, kit.defaultCoffeeId!, 'en-grano'));
});

test('unknown stock stays consultative and missing choices do not invent a coffee', () => {
  const order = buildKitOrderItem({ ...kit, coffeeChoices: [] }, '', 'en-grano');
  assert.match(order.notes ?? '', /por confirmar/);
});
