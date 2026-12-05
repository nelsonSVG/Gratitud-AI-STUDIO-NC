import assert from 'node:assert/strict';
import test from 'node:test';
import type { Pool } from 'pg';
import { parseProductMediaInput, createProductMediaHandlers, createProductMediaRepository, ProductMediaNotFoundError } from './product-media';

const productId = 'aab03f65-e34b-431b-9742-a456f023d000';
const mediaId = 'bff03f65-e34b-431b-9742-a456f023d000';
test('media validation accepts ordered unique UUIDs and an empty gallery', () => {
  assert.deepEqual(parseProductMediaInput({ media_ids: [mediaId.toUpperCase(), productId] }), [mediaId, productId]);
  assert.deepEqual(parseProductMediaInput({ media_ids: [] }), []);
  assert.equal(parseProductMediaInput({
    media_ids: Array.from({ length: 20 }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`),
  }).length, 20);
});
test('media validation rejects extra fields, invalid ids, duplicates and more than 20 entries', () => {
  for (const value of [null, [], {}, { media_ids: 'bad' }, { media_ids: ['bad'] },
    { media_ids: [mediaId, mediaId.toUpperCase()] }, { media_ids: [], actor: 'forged' },
    { media_ids: Array.from({ length: 21 }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`) }]) {
    assert.throws(() => parseProductMediaInput(value));
  }
});

function api(role: string | null) {
  let writes = 0;
  let reads = 0;
  return {
    handlers: createProductMediaHandlers({
      session: async () => role ? { role, username: 'operator' } : null,
      list: async () => { reads++; return []; },
      set: async () => { writes++; return []; },
    }),
    writes: () => writes,
    reads: () => reads,
  };
}
const request = (body: unknown = { media_ids: [mediaId] }, origin = 'https://www.gratitud.shop') =>
  new Request(`https://www.gratitud.shop/api/admin/products/${productId}/media`, {
    method: 'PUT', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body),
  });

test('media endpoints require a session and deny unrecognized roles', async () => {
  for (const [role, code] of [[null, 401], ['unexpected', 403]] as const) {
    const db = api(role);
    assert.equal((await db.handlers.GET(productId)).status, code);
    assert.equal((await db.handlers.PUT(request(), productId)).status, code);
    assert.equal(db.reads() + db.writes(), 0);
  }
});
test('all recognized roles may read while only owner/admin may replace a gallery', async () => {
  for (const role of ['owner', 'admin', 'editor', 'docente', 'viewer']) {
    const db = api(role);
    assert.deepEqual(await (await db.handlers.GET(productId)).json(), { media: [] });
    const response = await db.handlers.PUT(request(), productId);
    assert.equal(response.status, ['owner', 'admin'].includes(role) ? 200 : 403);
    assert.equal(db.writes(), ['owner', 'admin'].includes(role) ? 1 : 0);
  }
});
test('invalid gallery requests and cross-origin writes never reach storage', async () => {
  const db = api('owner');
  assert.equal((await db.handlers.PUT(request({ media_ids: ['bad'] }), productId)).status, 400);
  assert.equal((await db.handlers.PUT(request(), 'bad')).status, 400);
  assert.equal((await db.handlers.PUT(request(undefined, 'https://attacker.example'), productId)).status, 403);
  const malformed = new Request('https://www.gratitud.shop/api/admin/products/x/media', { method: 'PUT', body: '{' });
  assert.equal((await db.handlers.PUT(malformed, productId)).status, 400);
  assert.equal(db.writes(), 0);
});

function storage({ missingMedia = false, auditFails = false, missingProduct = false } = {}) {
  const calls: { sql: string; values?: unknown[] }[] = [];
  let released = false;
  const client = {
    async query(sql: string, values?: unknown[]) {
      calls.push({ sql, values });
      if (sql.startsWith('select id from gratitud.products')) {
        return { rows: missingProduct ? [] : [{ id: productId }], rowCount: missingProduct ? 0 : 1 };
      }
      if (sql.startsWith('select id from shared.media_assets')) {
        return { rows: missingMedia ? [] : [{ id: mediaId }], rowCount: missingMedia ? 0 : 1 };
      }
      if (sql.includes('insert into shared.audit_log') && auditFails) throw new Error('private detail');
      if (sql.includes('join shared.media_assets')) return { rows: [{ id: mediaId, url: 'https://example.test/photo.jpg', alt: 'Foto', sort_order: 0 }] };
      return { rows: [], rowCount: 0 };
    },
    release() { released = true; },
  };
  const pool = { connect: async () => client, query: client.query.bind(client) } as unknown as Pool;
  return { repository: createProductMediaRepository(pool), calls, released: () => released };
}
test('gallery replacement validates references before deleting links and audits before commit', async () => {
  const db = storage();
  const result = await db.repository.set(productId, { media_ids: [mediaId] }, 'operator');
  assert.equal(result[0].id, mediaId);
  const sql = db.calls.map(call => call.sql);
  assert.equal(sql[0], 'begin');
  assert.ok(sql.findIndex(s => s.includes('from shared.media_assets')) < sql.findIndex(s => s.startsWith('delete')));
  assert.ok(sql.findIndex(s => s.includes('shared.audit_log')) < sql.indexOf('commit'));
  assert.equal(sql.at(-1), 'commit');
  assert.equal(db.released(), true);
  const insert = db.calls.find(call => call.sql.includes('insert into gratitud.product_media'));
  assert.deepEqual(insert?.values, [productId, [mediaId]]);
});
test('missing media or product and audit failures roll back the gallery replacement', async () => {
  for (const options of [{ missingMedia: true }, { missingProduct: true }, { auditFails: true }]) {
    const db = storage(options);
    await assert.rejects(db.repository.set(productId, { media_ids: [mediaId] }, 'operator'));
    const sql = db.calls.map(call => call.sql);
    assert.equal(sql.at(-1), 'rollback');
    assert.equal(sql.includes('commit'), false);
    assert.equal(db.released(), true);
    if (options.missingMedia || options.missingProduct) assert.equal(sql.some(s => s.startsWith('delete')), false);
  }
});
test('empty gallery replacement removes links without inserting or validating media rows', async () => {
  const db = storage();
  await db.repository.set(productId, { media_ids: [] }, 'operator');
  const sql = db.calls.map(call => call.sql);
  assert.equal(sql.some(s => s.startsWith('delete from gratitud.product_media')), true);
  assert.equal(sql.some(s => s.includes('insert into gratitud.product_media')), false);
  assert.equal(sql.some(s => s.startsWith('select id from shared.media_assets')), false);
  assert.equal(sql.at(-1), 'commit');
});
test('missing products produce 404 rather than an empty successful gallery', async () => {
  const db = storage({ missingProduct: true });
  await assert.rejects(db.repository.list(productId), ProductMediaNotFoundError);
  const handlers = createProductMediaHandlers({
    session: async () => ({ role: 'owner', username: 'operator' }),
    list: db.repository.list,
    set: async () => [],
  });
  assert.equal((await handlers.GET(productId)).status, 404);
});
test('storage failures return a fixed API error without private details', async () => {
  const handlers = createProductMediaHandlers({
    session: async () => ({ role: 'owner', username: 'operator' }),
    list: async () => { throw new Error('private detail'); },
    set: async () => [],
  });
  const response = await handlers.GET(productId);
  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /private detail/);
});
