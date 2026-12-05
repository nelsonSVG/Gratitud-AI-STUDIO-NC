import assert from 'node:assert/strict';
import test from 'node:test';
import type { Pool } from 'pg';
import { MEDITATION_KIT } from './data/shared';
import { parseKitSettings, createKitRepository, createMeditationKitReader } from './meditation-kit';
import { createKitHandlers } from './meditation-kit-api';
import { seedMeditationKit } from '../ops/seed-meditation-kit';

const id = 'bff03f65-e34b-431b-9742-a456f023d000';
const coffeeId = 'bff03f65-e34b-431b-9742-a456f023d001';
const input = () => ({ content: structuredClone(MEDITATION_KIT), allowed_coffee_ids: [], default_coffee_id: null });

test('settings require all seven original components and reject unknown fields', () => {
  assert.deepEqual(parseKitSettings(input()), input());
  const missing = input();
  missing.content.contents.pop();
  assert.throws(() => parseKitSettings(missing));
  assert.throws(() => parseKitSettings({ ...input(), stock_units: 3 }));
  assert.throws(() => parseKitSettings({ ...input(), content: { ...MEDITATION_KIT, faqs: [{}] } }));
  assert.throws(() => parseKitSettings({ ...input(), allowed_coffee_ids: [id], default_coffee_id: coffeeId }));
});

test('settings save rejects nonpublished coffee and rolls back without stock changes', async () => {
  const calls: string[] = [];
  const client = {
    async query(sql: string) {
      calls.push(sql);
      return { rows: sql.includes('for update') ? [{ id, type: 'kit' }] : [] };
    },
    release() {},
  };
  const repo = createKitRepository({ connect: async () => client } as unknown as Pool);
  await assert.rejects(repo.saveKitSettings(id, { ...input(), allowed_coffee_ids: [coffeeId] }, 'owner'));
  assert.equal(calls.at(-1), 'rollback');
  assert.ok(!calls.some(sql => /update.*stock|insert into gratitud.kit_settings/.test(sql)));
});

test('public reader uses own variant, filters coffee choices and clears unpublished default', async () => {
  const settings = { ...input(), product_id: id, allowed_coffee_ids: [coffeeId], default_coffee_id: id };
  const product = { id, slug: 'meditation-kit', type: 'kit', name: 'Updated name', description: 'Updated description',
    status: 'published', variants: [{ name: '250g', status: 'published', stock_units: 0, price_cents: 12300 }] };
  const coffee = { ...product, id: coffeeId, slug: 'coffee', type: 'coffee', coffee_metadata: {}, label: null,
    variants: [{ name: '250 g', status: 'published', stock_units: null, price_cents: null }] };
  const read = createMeditationKitReader({
    products: async () => [product, coffee] as never,
    settings: async () => settings,
  });
  const result = await read();
  assert.equal(result?.stockUnits, 0);
  assert.equal(result?.priceCents, 12300);
  assert.equal(result?.product.name, 'Updated name');
  assert.equal(result?.defaultCoffeeId, null);
  assert.equal(result?.coffeeChoices.length, 1);
  assert.equal(result?.coffeeChoices[0].id, 'coffee');
  assert.equal(result?.coffeeChoices[0].inventoryStatus, 'pendiente_registrar');
  assert.match(result!.product.availabilityStatus, /Agotado/);
  assert.equal(await createMeditationKitReader({ products: async () => [], settings: async () => settings })(), null);
});

test('coffee selection excludes sold out, unpublished and non-250g variants', async () => {
  const base = { id, slug: 'meditation-kit', name: 'Kit', description: '', type: 'kit', status: 'published',
    variants: [{ status: 'published', stock_units: null, price_cents: null, name: 'Kit' }] };
  for (const variant of [
    { name: '1 kg', status: 'published', stock_units: 2 },
    { name: '250g', status: 'published', stock_units: 0 },
    { name: '250g', status: 'draft', stock_units: 2 },
  ]) {
    const coffee = { ...base, id: coffeeId, slug: 'coffee', type: 'coffee', variants: [variant], coffee_metadata: {} };
    const result = await createMeditationKitReader({
      products: async () => [base, coffee] as never, settings: async () => input(),
    })();
    assert.deepEqual(result?.coffeeChoices, []);
  }
});

test('kit API denies anonymous, editor writes and foreign origins before storage', async () => {
  let writes = 0;
  let user: { username: string; role: string } | null = null;
  const handlers = createKitHandlers({
    session: async () => user,
    repository: () => ({
      getKitSettings: async () => input(),
      saveKitSettings: async () => { writes++; return input(); },
    }),
  });
  const request = (origin = 'https://shop.test') => new Request('https://shop.test/api/admin/products/x/kit',
    { method: 'PUT', headers: { origin }, body: JSON.stringify(input()) });
  assert.equal((await handlers.get(id)).status, 401);
  user = { username: 'editor', role: 'editor' };
  assert.equal((await handlers.put(request(), id)).status, 403);
  user.role = 'owner';
  assert.equal((await handlers.put(request('https://evil.test'), id)).status, 403);
  assert.equal(writes, 0);
  assert.equal((await handlers.put(request(), id)).status, 200);
  assert.equal(writes, 1);
});

test('seed preserves static editorial content and commits product, variant, settings and media together', async () => {
  const calls: { sql: string; values?: unknown[] }[] = [];
  await seedMeditationKit({
    async query(sql: string, values?: unknown[]) {
      calls.push({ sql, values });
      if (sql.includes('returning id') || sql.includes('select id')) return { rows: [{ id }] };
      return { rows: [] };
    },
  } as never);
  assert.equal(calls[0].sql, 'begin');
  assert.equal(calls.at(-1)?.sql, 'commit');
  const settings = calls.find(c => c.sql.includes('insert into gratitud.kit_settings'));
  assert.deepEqual(JSON.parse(settings!.values![1] as string), MEDITATION_KIT);
  const variant = calls.find(c => c.sql.includes('insert into gratitud.product_variants'));
  assert.match(variant!.sql, /null,null/);
  assert.ok(calls.some(c => c.sql.includes('insert into gratitud.product_media')));
  assert.ok(!calls.some(c => /update gratitud.products|update gratitud.product_variants/.test(c.sql)));
});

test('seed failure rolls back without exposing infrastructure errors', async () => {
  const calls: string[] = [];
  await assert.rejects(seedMeditationKit({
    async query(sql: string) {
      calls.push(sql);
      if (sql.includes('insert into gratitud.products')) throw new Error('db failure');
      return { rows: [] };
    },
  } as never));
  assert.equal(calls.at(-1), 'rollback');
  assert.ok(!calls.includes('commit'));
});

test('save commits only after audit and audit failure rolls back settings', async () => {
  for (const auditFails of [false, true]) {
    const calls: string[] = [];
    let released = false;
    const client = {
      async query(sql: string) {
        calls.push(sql);
        if (sql.includes('for update')) return { rows: [{ id, type: 'kit' }] };
        if (sql.includes('shared.audit_log') && auditFails) throw new Error('private detail');
        return { rows: [] };
      },
      release() { released = true; },
    };
    const repo = createKitRepository({ connect: async () => client } as unknown as Pool);
    if (auditFails) await assert.rejects(repo.saveKitSettings(id, input(), 'owner'));
    else assert.deepEqual(await repo.saveKitSettings(id, input(), 'owner'), input());
    assert.equal(calls.at(-1), auditFails ? 'rollback' : 'commit');
    assert.ok(calls.some(sql => sql.includes('insert into gratitud.kit_settings')));
    assert.equal(released, true);
  }
});

test('reader uses eligible 250g variant even when a different presentation comes first', async () => {
  const kit = { id, slug: 'meditation-kit', type: 'kit', name: 'Kit', description: '',
    status: 'published', variants: [{ status: 'published', stock_units: null, price_cents: null }] };
  const coffee = { ...kit, id: coffeeId, slug: 'eligible', type: 'coffee',
    coffee_metadata: { variety: 'Bourbon', producer: 'private', farm: 'private', inventory_status: 'disponible' },
    variants: [
      { name: '1 kg', status: 'published', stock_units: 20, price_cents: 90000 },
      { name: '250g', status: 'published', stock_units: null, price_cents: 12000 },
    ] };
  const runtime = await createMeditationKitReader({
    products: async () => [kit, coffee] as never,
    settings: async () => ({ ...input(), default_coffee_id: coffeeId }),
  })();
  assert.equal(runtime?.defaultCoffeeId, 'eligible');
  assert.equal(runtime?.coffeeChoices[0].presentation, '250g');
  assert.equal(runtime?.coffeeChoices[0].stockUnits, null);
  assert.equal(runtime?.coffeeChoices[0].inventoryStatus, 'pendiente_registrar');
  assert.doesNotMatch(JSON.stringify(runtime), /private|producer|farm/);
});

test('reader returns null for unpublished kit and missing settings or published variant', async () => {
  const kit = { id, slug: 'meditation-kit', type: 'kit', status: 'draft', variants: [] };
  for (const status of ['draft', 'published']) {
    assert.equal(await createMeditationKitReader({
      products: async () => [{ ...kit, status }] as never,
      settings: async () => input(),
    })(), null);
  }
  assert.equal(await createMeditationKitReader({
    products: async () => [{ ...kit, status: 'published' }] as never,
    settings: async () => null,
  })(), null);
});

test('GET returns validated settings and rejects non-kit product IDs', async () => {
  let type = 'kit';
  const pool = {
    async query(sql: string) {
      return { rows: sql.includes('from gratitud.products') ? [{ id, type }] : [input()] };
    },
  } as unknown as Pool;
  const repo = createKitRepository(pool);
  assert.deepEqual(await repo.getKitSettings(id), input());
  type = 'coffee';
  await assert.rejects(repo.getKitSettings(id));
});
