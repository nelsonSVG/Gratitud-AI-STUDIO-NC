import test from 'node:test';
import assert from 'node:assert/strict';
import { createAssistantHandlers } from './assistant-api';
const request = (data: unknown, origin = 'https://example.test') => new Request('https://example.test/api/admin/assistants',
  { method: 'POST', headers: { origin }, body: JSON.stringify(data) });
test('credential operations deny admins before any credential consumer', async () => {
  let consumed = false;
  const handlers = createAssistantHandlers({
    session: async () => ({ role: 'admin', username: 'admin-test' }),
    status: async () => ({}), saveKey: async () => { consumed = true; },
    saveSettings: async () => {}, models: async () => { consumed = true; return []; },
  });
  assert.equal((await handlers.post(request({ action: 'key', provider: 'groq', key: 'private' }))).status, 403);
  assert.equal((await handlers.post(request({ action: 'test', provider: 'groq' }))).status, 403);
  assert.equal(consumed, false);
  assert.equal((await handlers.post(request({}, 'https://untrusted.test'))).status, 403);
});
