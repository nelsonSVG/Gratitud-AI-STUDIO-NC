import assert from 'node:assert/strict';
import test from 'node:test';
import { isProductAvailable, isVariantAvailable } from './catalog-availability';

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
