import test from 'node:test';
import assert from 'node:assert/strict';
import { productLookup, draftOrder } from './assistant-tools';
import type { Product } from './products';

const product: Product = { id: 'p1', slug: 'cafe', name: 'Café', type: 'coffee',
  description: 'Descripción pública', status: 'published', availability: 'available', sort_order: 1, coffee_metadata: {}, label: null,
  variants: [{ id: 'v1', name: '250 g', sku: null, price_cents: 3000000, stock_units: 4, status: 'published' }] };
test('lookup exposes only published public fields and draft totals come from stored price', () => {
  const records = [product, { ...product, id: 'hidden', status: 'draft' as const }];
  assert.equal(productLookup(records, '').length, 1);
  assert.ok(!JSON.stringify(productLookup(records, '')).includes('coffee_metadata'));
  const draft = draftOrder(records, [{ variantId: 'v1', quantity: 2 }]);
  assert.equal(draft.total_cents, 6000000);
  assert.equal(draft.status, 'draft');
  assert.equal(draft.reserved, false);
  assert.ok(draft.whatsappUrl.startsWith('https://wa.me/'));
  assert.throws(() => draftOrder(records, [{ variantId: 'v1', quantity: 5 }]));
  assert.throws(() => draftOrder(records, [{ variantId: 'invented', quantity: 1 }]));
});
