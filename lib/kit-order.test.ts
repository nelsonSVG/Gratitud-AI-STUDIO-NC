import assert from 'node:assert/strict';
import test from 'node:test';
import { KIT_BUMP, KIT_NAVIDAD, buildKitOrderMessage, kitOrderTotalCents } from './data/kit-navidad';

test('sin adicional el total es el precio del kit por la cantidad', () => {
  assert.equal(kitOrderTotalCents({ quantity: 1 }), 19_990_000);
  assert.equal(kitOrderTotalCents({ quantity: 2 }), 39_980_000);
});

test('la bolsa adicional suma una sola vez y no multiplica por la cantidad de kits', () => {
  assert.equal(kitOrderTotalCents({ quantity: 1, extraBag: true }), 19_990_000 + 4_500_000);
  assert.equal(kitOrderTotalCents({ quantity: 2, extraBag: true }), 39_980_000 + 4_500_000);
});

test('el adicional nunca viene aceptado por defecto', () => {
  const message = buildKitOrderMessage({ quantity: 1, grind: 'grano', fulfillment: 'pickup' });
  assert.doesNotMatch(message, /Adicional/);
});

test('aceptar el adicional lo escribe en el mensaje con su precio', () => {
  const message = buildKitOrderMessage({ quantity: 1, grind: 'grano', fulfillment: 'pickup', extraBag: true });
  assert.match(message, /Otra bolsa de Ancestros 250 g/);
  assert.match(message, /244\.900/);
});

test('el mensaje aclara que la taza no está incluida', () => {
  const message = buildKitOrderMessage({ quantity: 1, grind: 'espresso', fulfillment: 'shipping', city: 'Bogotá' });
  assert.match(message, /taza no está incluida/);
  assert.match(message, /Total de productos/);
});

test('el precio del adicional está alineado con el catálogo', () => {
  assert.equal(KIT_BUMP.priceCents, 4_500_000);
  assert.equal(KIT_NAVIDAD.priceCents, 19_990_000);
});
