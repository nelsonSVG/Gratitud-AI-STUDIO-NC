import assert from 'node:assert/strict';
import test from 'node:test';
import { INITIAL_COFFEES } from './data/coffees';
import { isRetiredCoffee, publicFallbackCoffees } from './catalog-visibility';

test('Pentacle está retirado del catálogo público', () => {
  assert.equal(isRetiredCoffee('pentacle-ombligon-decaf'), true);
  assert.equal(isRetiredCoffee('ombligon-decaf'), false);
});

test('el respaldo público excluye lo retirado y conserva el resto', () => {
  const fallback = publicFallbackCoffees(INITIAL_COFFEES);
  const ids = fallback.map(coffee => coffee.id);
  assert.equal(fallback.length, INITIAL_COFFEES.length - 1);
  assert.equal(ids.includes('pentacle-ombligon-decaf'), false);
  assert.equal(ids.includes('ombligon-decaf'), true);
});
