import {strict as assert} from 'node:assert';
import {test} from 'node:test';

const sessionPath = require.resolve('./session');
const dbPath = require.resolve('./db');
require(sessionPath);
require(dbPath);
let actor: {id: string; role: string} | null = null;
let queries: string[] = [];
require.cache[sessionPath]!.exports = {getSession: async () => actor};
require.cache[dbPath]!.exports = {database: () => ({
  query: async (sql: string) => {
    queries.push(sql);
    return {rows: [{whatsapp_group_url: 'https://chat.whatsapp.com/private'}]};
  },
})};
const {GET, PUT} = require('../../app/sites/almas/api/admin/settings/route');

const valid = {session_price: 10, half_price: 20, full_price: 30, start_date: '2026-11-23', time_label: '7pm', whatsapp: '123', bre_b_key: 'key', whatsapp_group_url: 'https://chat.whatsapp.com/private', service_fee_cop: 1000, wompi_enabled: true};
function put(origin: string | null = 'https://example.org', body: unknown = valid) {
  const headers: Record<string, string> = {'content-type': 'application/json'};
  if (origin !== null) headers.origin = origin;
  return PUT(new Request('https://example.org/api/admin/settings', {method: 'PUT', headers, body: JSON.stringify(body)}));
}

test('GET checks the active session and configuration access before reading settings', async () => {
  for (const role of [null, 'viewer', 'docente', 'editor', 'unknown']) {
    actor = role ? {id: '1', role} : null;
    queries = [];
    const response = await GET();
    assert.equal(response.status, role ? 403 : 401);
    assert.equal(queries.length, 0);
    assert.doesNotMatch(JSON.stringify(await response.json()), /chat\.whatsapp\.com/);
  }
  for (const role of ['owner', 'admin']) {
    actor = {id: '1', role};
    queries = [];
    const response = await GET();
    assert.equal(response.status, 200);
    assert.equal((await response.json()).whatsapp_group_url, valid.whatsapp_group_url);
    assert.equal(queries.length, 1);
  }
});

test('PUT only permits active owner and admin sessions', async () => {
  for (const role of [null, 'editor', 'viewer', 'docente', 'unknown']) {
    actor = role ? {id: '1', role} : null;
    queries = [];
    assert.equal((await put()).status, role ? 403 : 401);
    assert.equal(queries.length, 0);
  }
  for (const role of ['owner', 'admin']) {
    actor = {id: '1', role};
    queries = [];
    assert.equal((await put()).status, 200);
    assert.equal(queries.length, 1);
  }
});

test('PUT rejects missing, malformed and cross-origin requests before writing', async () => {
  actor = {id: '1', role: 'owner'};
  for (const origin of [null, 'null', 'https://evil.example', 'https://example.org.evil.example', 'http://example.org', 'https://example.org:444']) {
    queries = [];
    assert.equal((await put(origin)).status, 403);
    assert.equal(queries.length, 0);
  }
});

test('PUT still validates fields before writing', async () => {
  actor = {id: '1', role: 'admin'};
  queries = [];
  assert.equal((await put('https://example.org', {...valid, session_price: -1})).status, 400);
  assert.equal(queries.length, 0);
});
