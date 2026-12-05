import assert from 'node:assert/strict';
import test from 'node:test';
import { createProductHandlers } from './products-api';

const id = 'bff03f65-e34b-431b-9742-a456f023d000';
function setup(role: string | null, failure = false) {
  let writes = 0;
  const handlers = createProductHandlers({
    session: async () => role ? { username: 'operator', role } : null,
    repository: () => ({
      list: async () => [],
      get: async () => ({ id }),
      create: async () => { writes++; if (failure) throw new Error('database private detail'); return { id }; },
      update: async () => { writes++; return { id }; },
    }),
  });
  return { handlers, writes: () => writes };
}
const request = (body: unknown, origin = 'https://www.gratitud.shop') => new Request('https://www.gratitud.shop/api/admin/products', {
  method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body),
});

test('anonymous requests cannot read or mutate products', async () => {
  const { handlers } = setup(null);
  assert.equal((await handlers.list()).status, 401);
  assert.equal((await handlers.create(request({}))).status, 401);
});
test('known read roles can read but only owner and admin mutate', async () => {
  for (const role of ['owner', 'admin', 'editor', 'docente', 'viewer']) {
    const db = setup(role);
    assert.equal((await db.handlers.list()).status, 200);
    assert.equal((await db.handlers.create(request({}))).status, ['owner', 'admin'].includes(role) ? 201 : 403);
    assert.equal(db.writes(), ['owner', 'admin'].includes(role) ? 1 : 0);
  }
  assert.equal((await setup('unexpected').handlers.list()).status, 403);
});
test('cross-origin and malformed requests fail before mutation', async () => {
  const db = setup('owner');
  assert.equal((await db.handlers.create(request({}, 'https://attacker.example'))).status, 403);
  const malformed = new Request('https://www.gratitud.shop/api/admin/products', { method: 'POST', body: '{' });
  assert.equal((await db.handlers.create(malformed)).status, 400);
  assert.equal(db.writes(), 0);
});
test('storage failure returns a fixed message without infrastructure details', async () => {
  const response = await setup('owner', true).handlers.create(request({}));
  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /database|private detail/);
});
test('collection and detail responses use the agreed envelopes', async () => {
  const { handlers } = setup('owner');
  assert.deepEqual(await (await handlers.list()).json(), { products: [] });
  assert.deepEqual(await (await handlers.get(id)).json(), { product: { id } });
  assert.deepEqual(await (await handlers.update(request({ status: 'archived' }), id)).json(), { product: { id } });
});
