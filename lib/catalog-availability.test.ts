import assert from 'node:assert/strict';
import test from 'node:test';
import { isProductAvailable, isProductListed, isProductPurchasable, isVariantAvailable } from './catalog-availability';

const variant = (stock_units: number | null, status = 'published') => ({ stock_units, status });

test('stock desconocido sigue disponible: null no es cero', () => {
  assert.equal(isVariantAvailable(variant(null)), true);
  assert.equal(isVariantAvailable(variant(4)), true);
});

test('cero confirmado deja la presentación agotada', () => {
  assert.equal(isVariantAvailable(variant(0)), false);
});

test('una presentación archivada o en borrador no cuenta como disponible', () => {
  assert.equal(isVariantAvailable(variant(5, 'archived')), false);
  assert.equal(isVariantAvailable(variant(5, 'draft')), false);
});

test('el producto aparece solo si está publicado y conserva una presentación disponible', () => {
  assert.equal(isProductAvailable({ status: 'published', variants: [variant(0), variant(3)] }), true);
  assert.equal(isProductAvailable({ status: 'published', variants: [variant(0)] }), false);
  assert.equal(isProductAvailable({ status: 'published', variants: [] }), false);
});

test('apagado o en borrador no aparece aunque tenga existencias', () => {
  assert.equal(isProductAvailable({ status: 'archived', variants: [variant(9)] }), false);
  assert.equal(isProductAvailable({ status: 'draft', variants: [variant(9)] }), false);
});

test('próximamente se muestra aunque no haya existencias, pero no se puede comprar', () => {
  const upcoming = { status: 'published' as const, availability: 'coming_soon' as const, variants: [variant(0)] };
  assert.equal(isProductListed(upcoming), true);
  assert.equal(isProductPurchasable(upcoming), false);
});

test('agotado se muestra sin permitir la compra, aunque tenga existencias cargadas', () => {
  const soldOut = { status: 'published' as const, availability: 'sold_out' as const, variants: [variant(8)] };
  assert.equal(isProductListed(soldOut), true);
  assert.equal(isProductPurchasable(soldOut), false);
});

test('un producto publicado y disponible se lista y se puede comprar', () => {
  const ready = { status: 'published' as const, availability: 'available' as const, variants: [variant(3)] };
  assert.equal(isProductListed(ready), true);
  assert.equal(isProductPurchasable(ready), true);
});

test('agotado por existencias en cero y sin aviso no se lista', () => {
  const zero = { status: 'published' as const, variants: [variant(0)] };
  assert.equal(isProductListed(zero), false);
  assert.equal(isProductPurchasable(zero), false);
});
