import assert from 'node:assert/strict';
import test from 'node:test';
import { createEventHandlers } from './events-api';

function fixture(role: string | null) {
  let writes = 0;
  const handlers = createEventHandlers({
    session: async () => role ? { username: 'felipe', role } : null,
    repository: () => ({
      list: async () => [], get: async () => ({ id: 'one' }),
      create: async (_input, actor) => { writes++; return { actor }; },
      update: async (_id, _input, actor) => { writes++; return { actor }; },
    }),
  });
  return { handlers, writes: () => writes };
}
const request = (origin = 'https://www.gratitud.shop') => new Request('https://www.gratitud.shop/api/admin/events', {
  method: 'POST', headers: { origin }, body: '{}',
});
test('events require session, all known roles can read but only owner/admin write', async () => {
  assert.equal((await fixture(null).handlers.list()).status, 401);
  for (const role of ['owner', 'admin', 'editor', 'docente', 'viewer']) {
    const f = fixture(role);
    assert.equal((await f.handlers.list()).status, 200);
    assert.equal((await f.handlers.create(request())).status, ['owner', 'admin'].includes(role) ? 201 : 403);
  }
  assert.equal((await fixture('unknown').handlers.list()).status, 403);
});
test('cross-origin and cross-site writes never reach storage', async () => {
  const f = fixture('owner');
  assert.equal((await f.handlers.create(request('https://attacker.example'))).status, 403);
  const cross = request(); cross.headers.set('sec-fetch-site', 'cross-site');
  assert.equal((await f.handlers.create(cross)).status, 403);
  assert.equal(f.writes(), 0);
});
test('writes use the session actor and malformed JSON returns no-store 400', async () => {
  const f = fixture('owner');
  assert.deepEqual(await (await f.handlers.create(request())).json(), { event: { actor: 'felipe' } });
  const response = await f.handlers.create(new Request('https://www.gratitud.shop/api/admin/events', { method: 'POST', body: '{' }));
  assert.equal(response.status, 400);
  assert.equal(response.headers.get('cache-control'), 'no-store');
});
