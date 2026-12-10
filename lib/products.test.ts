import assert from 'node:assert/strict';
import test from 'node:test';
import type { Pool } from 'pg';
import { createProductsRepository, productToCoffee, Product } from './products';

const id = 'bff03f65-e34b-431b-9742-a456f023d000';
function storage(auditFails = false) {
  const calls: string[] = [];
  let released = false;
  const client = {
    async query(sql: string) {
      calls.push(sql);
      if (sql.includes('insert into shared.audit_log') && auditFails) throw new Error('private infrastructure detail');
      if (sql.includes('insert into gratitud.products')) return { rows: [{ id }], rowCount: 1 };
      if (sql.includes('select p.id')) return { rows: [{
        id, slug: 'ritual', name: 'Ritual', type: 'coffee', status: 'draft',
        coffee_metadata: { variety: 'Bourbon', producer: 'private' },
        variants: [], label: { template_style: 'editorial', config: { x: 1, farm: 'private' } },
      }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    },
    release() { released = true; },
  };
  const pool = { connect: async () => client, query: client.query.bind(client) } as unknown as Pool;
  return { repository: createProductsRepository(pool), calls, released: () => released };
}

test('an update cannot modify a variant owned by another product', async () => {
  const calls: string[] = [];
  const client = {
    async query(sql: string) {
      calls.push(sql);
      if (sql.includes('for update')) return { rows: [{ id, coffee_metadata: {} }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    },
    release() {},
  };
  const pool = { connect: async () => client } as unknown as Pool;
  await assert.rejects(createProductsRepository(pool).update(id, {
    variants: [{ id, name: 'Foreign', price_cents: 100, stock_units: 1 }],
  }, 'operator'), /variante/);
  assert.equal(calls.at(-1), 'rollback');
  assert.equal(calls.some(sql => sql.includes('shared.audit_log')), false);
});

test('writes commit only after audit and return sanitized data', async () => {
  const db = storage();
  const product = await db.repository.create({ slug: 'ritual', name: 'Ritual', type: 'coffee' }, 'operator');
  assert.equal(product.id, id);
  assert.deepEqual(product.coffee_metadata, { variety: 'Bourbon' });
  assert.deepEqual(product.label?.config, { x: 1 });
  assert.equal(db.calls[0], 'begin');
  assert.ok(db.calls.findIndex(sql => sql.includes('shared.audit_log')) < db.calls.indexOf('commit'));
  assert.equal(db.calls.at(-1), 'commit');
  assert.equal(db.released(), true);
});

test('an audit failure rolls back the whole write and releases the client', async () => {
  const db = storage(true);
  await assert.rejects(db.repository.create({ slug: 'ritual', name: 'Ritual', type: 'coffee' }, 'operator'));
  assert.equal(db.calls.at(-1), 'rollback');
  assert.equal(db.calls.includes('commit'), false);
  assert.equal(db.released(), true);
});

test('invalid inputs fail before connecting to storage', async () => {
  const db = storage();
  await assert.rejects(db.repository.create({ slug: '../invalid' }, 'operator'));
  assert.deepEqual(db.calls, []);
});

test('public reads exclude unpublished records and never select label configs', async () => {
  const db = storage();
  await db.repository.listPublished();
  assert.equal(db.calls.length, 1);
  assert.match(db.calls[0], /p.status = 'published'/);
  assert.match(db.calls[0], /v.status = 'published'/);
  assert.doesNotMatch(db.calls[0], /product_labels|legacy_coffee/);
});

test('legacy coffee mapping preserves slugs, metadata, zero prices and unknown stock', () => {
  const coffee = productToCoffee({
    id, slug: 'ritual', name: 'Ritual', type: 'coffee', description: '', status: 'published', availability: 'available', sort_order: 0,
    coffee_metadata: { variety: 'Bourbon', process: 'Honey', presentation: '250g',
      recommended_bag: 'transparente', template_style: 'blend', inventory_status: 'pendiente' },
    variants: [{ id, name: '250g', sku: null, price_cents: 0, stock_units: null, status: 'published' }], label: null,
  } as Product);
  assert.equal(coffee.id, 'ritual');
  assert.equal(coffee.variety, 'Bourbon');
  assert.equal(coffee.recommendedBag, 'transparente');
  assert.equal(coffee.inventoryStatus, 'pendiente_registrar');
  assert.equal(coffee.stockUnits, null);
  assert.match(coffee.priceLabel, /0/);
});
