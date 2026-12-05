import assert from 'node:assert/strict';
import test from 'node:test';
import type { Pool } from 'pg';
import { createMediaDeleteHandler } from './media-delete';

const id = 'bff03f65-e34b-431b-9742-a456f023d000';
const url = 'https://example.test/image.jpg';
const request = (origin = 'https://www.gratitud.shop') => new Request(
  `https://www.gratitud.shop/api/admin/media/${id}`, { method: 'DELETE', headers: { origin } },
);
function setup(options: {
  role?: string | null; linked?: boolean; urlLinked?: boolean; missing?: boolean;
  auditFails?: boolean; blobFails?: boolean; foreignKeyFails?: boolean;
} = {}) {
  const calls: string[] = [];
  let released = false;
  const client = {
    async query(sql: string) {
      calls.push(sql);
      if (sql.includes('from shared.media_assets') && sql.includes('for update')) {
        return { rows: options.missing ? [] : [{ id, url, alt: 'Foto' }] };
      }
      if (sql.includes('pg_constraint')) return { rows: [{
        schema_name: 'gratitud', table_name: 'product_media', source_columns: ['media_id'], target_columns: ['id'],
      }] };
      if (sql.includes('from "gratitud"."product_media"')) return { rows: options.linked ? [{ linked: 1 }] : [] };
      if (sql.includes('from shared.events')) return { rows: options.urlLinked ? [{ linked: 1 }] : [] };
      if (sql.startsWith('delete from shared.media_assets') && options.foreignKeyFails) {
        throw Object.assign(new Error('private constraint detail'), { code: '23503' });
      }
      if (sql.includes('insert into shared.audit_log') && options.auditFails) throw new Error('private audit detail');
      return { rows: [], rowCount: 1 };
    },
    release() { released = true; },
  };
  const handler = createMediaDeleteHandler({
    session: async () => {
      const role = options.role === undefined ? 'owner' : options.role;
      return role ? { role, username: 'operator' } : null;
    },
    pool: () => ({ connect: async () => client }) as unknown as Pool,
    deleteBlob: async (value: string) => {
      assert.equal(value, url);
      calls.push('blob.delete');
      if (options.blobFails) throw new Error('private blob token detail');
    },
  });
  return { handler, calls, released: () => released };
}

test('media deletion denies missing sessions and all roles except owner/admin', async () => {
  for (const [role, code] of [[null, 401], ['editor', 403], ['viewer', 403], ['docente', 403], ['unexpected', 403]] as const) {
    const db = setup({ role });
    assert.equal((await db.handler(request(), id)).status, code);
    assert.deepEqual(db.calls, []);
  }
});
test('invalid UUID and cross-origin requests never access storage', async () => {
  const db = setup();
  assert.equal((await db.handler(request(), 'invalid')).status, 400);
  assert.equal((await db.handler(request('https://attacker.example'), id)).status, 403);
  const crossSite = request();
  crossSite.headers.set('sec-fetch-site', 'cross-site');
  assert.equal((await db.handler(crossSite, id)).status, 403);
  assert.deepEqual(db.calls, []);
});
test('foreign key and URL references block both SQL deletion and Blob deletion', async () => {
  for (const options of [{ linked: true }, { urlLinked: true }]) {
    const db = setup(options);
    const response = await db.handler(request(), id);
    assert.equal(response.status, 409);
    assert.equal(db.calls.some(sql => sql.startsWith('delete from shared.media_assets')), false);
    assert.equal(db.calls.includes('blob.delete'), false);
    assert.equal(db.calls.at(-1), 'rollback');
    assert.equal(db.released(), true);
  }
});
test('successful deletion commits SQL and audit before deleting the Blob', async () => {
  for (const role of ['owner', 'admin']) {
    const db = setup({ role });
    const response = await db.handler(request(), id);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { deleted: true, blob_deleted: true });
    assert.ok(db.calls.findIndex(sql => sql.includes('for update')) < db.calls.findIndex(sql => sql.includes('pg_constraint')));
    assert.ok(db.calls.findIndex(sql => sql.startsWith('delete from shared.media_assets')) <
      db.calls.findIndex(sql => sql.includes('insert into shared.audit_log')));
    assert.ok(db.calls.indexOf('commit') < db.calls.indexOf('blob.delete'));
    assert.equal(db.released(), true);
  }
});
test('audit or late FK failure rolls back and never touches the Blob', async () => {
  for (const [options, code] of [[{ auditFails: true }, 500], [{ foreignKeyFails: true }, 409]] as const) {
    const db = setup(options);
    const response = await db.handler(request(), id);
    assert.equal(response.status, code);
    assert.equal(db.calls.at(-1), 'rollback');
    assert.equal(db.calls.includes('blob.delete'), false);
    assert.doesNotMatch(await response.text(), /private|constraint detail|audit detail/);
  }
});
test('Blob cleanup failure leaves the SQL deletion committed without exposing error details', async () => {
  const db = setup({ blobFails: true });
  const response = await db.handler(request(), id);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { deleted: true, blob_deleted: false });
  assert.equal(db.calls.includes('commit'), true);
  assert.equal(db.calls.includes('rollback'), false);
});
test('missing asset returns 404 and never attempts a Blob deletion', async () => {
  const db = setup({ missing: true });
  assert.equal((await db.handler(request(), id)).status, 404);
  assert.equal(db.calls.at(-1), 'rollback');
  assert.equal(db.calls.includes('blob.delete'), false);
});
