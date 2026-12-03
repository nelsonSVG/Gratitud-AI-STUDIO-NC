import {strict as assert} from 'node:assert';
import {test} from 'node:test';
const dbPath = require.resolve('./db');
require(dbPath);
const calls: unknown[][] = [];
let failDatabase = false;
require.cache[dbPath]!.exports = {database: () => ({query: async (_sql: string, values: unknown[]) => {if (failDatabase) throw new Error('private database details'); calls.push(values); return {rows: []};}})};
const {POST} = require('../../app/sites/almas/api/track/route');

function request(body: unknown) {
  return new Request('http://localhost/api/track', {method: 'POST', body: JSON.stringify(body)});
}
test('endpoint rejects private paths, extra fields and forged event names', async () => {
  for (const body of [
    {event: 'page_view', path: '/bienvenida?token=secret'},
    {event: 'page_view', path: '/admin'},
    {event: 'page_view', path: '/', source: 'https://example.org/bienvenida?token=secret'},
    {event: 'page_view', path: '/pago/resultado'},
    {event: 'purchase', path: '/'},
    null,
  ]) assert.equal((await POST(request(body))).status, 400);
  assert.equal(calls.length, 0);
});

test('endpoint stores only the allowlisted event and path', async () => {
  assert.equal((await POST(request({event: 'arcano_reading_opened', path: '/arcano-2027'}))).status, 200);
  assert.deepEqual(calls, [['arcano_reading_opened', '/arcano-2027']]);
});

test('database failure returns an error and logs a safe diagnostic', async () => {
  const originalError = console.error;
  const logs: unknown[][] = [];
  try {
    failDatabase = true;
    console.error = (...args: unknown[]) => { logs.push(args); };
    const response = await POST(request({event: 'page_view', path: '/'}));
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {ok: false});
    assert.equal(logs.length, 1);
    assert.doesNotMatch(JSON.stringify(logs), /private database details|page_view/);
  } finally {
    failDatabase = false;
    console.error = originalError;
  }
});

test('endpoint rejects oversized and invalid requests and limits bursts', async () => {
  assert.equal((await POST(new Request('http://localhost/api/track', {method: 'POST', body: 'x'.repeat(513)}))).status, 413);
  assert.equal((await POST(new Request('http://localhost/api/track', {method: 'POST', body: '{'}))).status, 400);
  let status = 0;
  for (let i = 0; i < 125; i++) status = (await POST(request({event: 'page_view', path: '/'}))).status;
  assert.equal(status, 429);
});
