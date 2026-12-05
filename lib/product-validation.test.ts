import assert from 'node:assert/strict';
import test from 'node:test';
import { parseProductInput, ProductValidationError, safeProductJson, mergeProductJson } from './product-validation';

const base = { slug: 'cafe-ritual', name: 'Ritual', type: 'coffee' };

test('creation supplies safe defaults and preserves zero and unknown stock', () => {
  const result = parseProductInput({ ...base, variants: [{ name: '250g', price_cents: 0, stock_units: null }] });
  assert.equal(result.status, 'draft');
  assert.equal(result.sort_order, 0);
  assert.deepEqual(result.variants, [{ name: '250g', sku: null, price_cents: 0, stock_units: null, status: 'draft' }]);
});

test('rejects invalid product types, states, slugs and unknown fields', () => {
  for (const extra of [{ type: 'course' }, { status: 'deleted' }, { status: null }, { sort_order: null }, { slug: '../bad' }, { producer: 'private' }, { name: '' }]) {
    assert.throws(() => parseProductInput({ ...base, ...extra }), ProductValidationError);
  }
  for (const type of ['coffee', 'kit', 'accessory', 'other']) {
    assert.equal(parseProductInput({ ...base, type }).type, type);
  }
});

test('prices and stock accept only nullable nonnegative PostgreSQL integers', () => {
  for (const key of ['price_cents', 'stock_units']) {
    for (const value of [-1, 1.1, '100', Infinity, 2147483648]) {
      assert.throws(() => parseProductInput({ ...base, variants: [{ name: 'One', [key]: value }] }), ProductValidationError);
    }
  }
});

test('patches are partial, cannot change slugs or inject variant identifiers on create', () => {
  assert.deepEqual(parseProductInput({ status: 'archived' }, true), { status: 'archived' });
  assert.throws(() => parseProductInput({ slug: 'another' }, true), ProductValidationError);
  assert.throws(() => parseProductInput({}, true), ProductValidationError);
  assert.throws(() => parseProductInput({ ...base, variants: [{ id: 'bff03f65-e34b-431b-9742-a456f023d000', name: 'One' }] }), ProductValidationError);
  assert.throws(() => parseProductInput({ variants: [{ id: 'bad' }] }, true), ProductValidationError);
});

test('label configuration retains arbitrary design settings but rejects private keys recursively', () => {
  const label = { template_style: 'editorial', config: { art: { x: 12 }, font: 'Original' } };
  assert.deepEqual(parseProductInput({ ...base, label }).label, label);
  for (const key of ['producer', 'CREATOR', 'farm', 'api_key', 'supplierName', '__proto__']) {
    const config = JSON.parse(`{"nested":{"${key}":"private"}}`);
    assert.throws(() => parseProductInput({ ...base, label: { ...label, config } }), ProductValidationError);
  }
});

test('safe serialization omits private legacy fields and merges design patches without dropping settings', () => {
  assert.deepEqual(safeProductJson({ name: 'Ritual', producer: 'private', nested: [{ farm: 'private', x: 1 }] }),
    { name: 'Ritual', nested: [{ x: 1 }] });
  assert.deepEqual(mergeProductJson({ art: { x: 1, y: 2 }, unknown: true }, { art: { x: 3 } }),
    { art: { x: 3, y: 2 }, unknown: true });
});

test('coffee metadata is allowlisted and duplicate variant ids are rejected', () => {
  assert.throws(() => parseProductInput({ ...base, coffee_metadata: { producer: 'private' } }), ProductValidationError);
  const id = 'bff03f65-e34b-431b-9742-a456f023d000';
  assert.throws(() => parseProductInput({ variants: [{ id, name: 'One' }, { id, name: 'Two' }] }, true), ProductValidationError);
});
