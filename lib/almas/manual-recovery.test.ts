import {strict as assert} from 'node:assert';
import {test} from 'node:test';

const sessionPath = require.resolve('./session');
const dbPath = require.resolve('./db');
require(sessionPath);
require(dbPath);
let actor: {id: string; role: string} | null = {id: '12', role: 'owner'};
let queries: {sql: string; values: unknown[]}[] = [];
let rows: Record<string, unknown>[] = [{full_name: 'Ana'}];
let replay: Record<string, unknown> | null = null;
require.cache[sessionPath]!.exports = {getSession: async () => actor};
require.cache[dbPath]!.exports = {database: () => ({connect: async () => ({
  query: async (sql: string, values: unknown[] = []) => {
    queries.push({sql, values});
    if (/select[\s\S]*manual_payments/i.test(sql)) return {rows};
    if (/select[\s\S]*manual_welcome_recoveries/i.test(sql)) return {rows: replay ? [replay] : []};
    if (/insert into manual_welcome_recoveries/i.test(sql)) return {rows: replay ? [] : [{id: '1'}]};
    return {rows: []};
  },
  release: () => {},
})})};
process.env.ALMAS_APP_URL = 'https://example.org';

function route() {
  try { return require('../../app/sites/almas/api/admin/manual-payments/[id]/recover/route').POST; }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'MODULE_NOT_FOUND') return null;
    throw error;
  }
}
const key = '2c7e98d1-1020-46c4-9eb5-1c1a42a25591';
async function post(origin = 'https://example.org', id = '42') {
  const handler = route();
  assert.ok(handler, 'recovery endpoint must exist');
  return handler(new Request(`https://example.org/api/admin/manual-payments/${id}/recover`, {
    method: 'POST', headers: {origin, 'content-type': 'application/json'},
    body: JSON.stringify({idempotencyKey: key}),
  }), {params: Promise.resolve({id})});
}

test('recovery rejects unauthorized and cross-origin requests without writes', async () => {
  for (const user of [null, {id: '2', role: 'editor'}]) {
    actor = user; queries = [];
    assert.equal((await post()).status, user ? 403 : 401);
    assert.equal(queries.length, 0);
  }
  actor = {id: '12', role: 'owner'}; queries = [];
  assert.equal((await post('https://evil.example')).status, 403);
  assert.equal(queries.length, 0);
});

test('authorized recovery locks the approved enrollment, revokes previous tokens and records an audit without storing raw token', async () => {
  for (const role of ['owner', 'admin', 'docente']) {
    actor = {id: '12', role}; queries = []; rows = [{full_name: 'Ana'}];
    const response = await post();
    assert.equal(response.status, 201);
    const body = await response.json();
    assert.match(body.welcomeUrl, /^https:\/\/example.org\/bienvenida\?token=/);
    assert.match(response.headers.get('cache-control') || '', /no-store/);
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
    assert.ok(queries.some(q => /for update/i.test(q.sql)));
    assert.ok(queries.some(q => /update manual_welcome_tokens/i.test(q.sql)));
    assert.ok(queries.some(q => /insert into manual_welcome_recoveries/i.test(q.sql)));
    const token = new URL(body.welcomeUrl).searchParams.get('token');
    assert.ok(queries.every(q => !q.values.includes(token)));
  }
});

test('recovery rejects missing or unapproved enrollment', async () => {
  actor = {id: '12', role: 'owner'}; queries = []; rows = [];
  assert.equal((await post()).status, 404);
  assert.ok(!queries.some(q => /update manual_welcome_tokens/i.test(q.sql)));
});

test('accepts the confirmed panel origin and explicitly configured origins, but not a forged origin', async () => {
  actor = {id: '12', role: 'owner'}; rows = [{full_name: 'Ana'}]; replay = null;
  process.env.ALMAS_MANUAL_RECOVERY_TRUSTED_ORIGINS = 'https://future.example.org';
  try {
    assert.equal((await post('https://example.org')).status, 201);
    process.env.ALMAS_APP_URL = 'https://almas-en-gratitud.vercel.app';
    assert.equal((await post('https://almas-en-gratitud.vercel.app')).status, 201);
    assert.equal((await post('https://almasengratitud.svgvisual.com')).status, 201);
    assert.equal((await post('https://future.example.org')).status, 201);
    queries = [];
    assert.equal((await post('https://almasengratitud.svgvisual.com.evil.example')).status, 403);
    assert.equal(queries.length, 0);
  } finally { delete process.env.ALMAS_MANUAL_RECOVERY_TRUSTED_ORIGINS; process.env.ALMAS_APP_URL = 'https://example.org'; }
});

test('replay does not revoke or disclose a token and reused keys across enrollments conflict', async () => {
  actor = {id: '12', role: 'owner'}; rows = [{full_name: 'Ana'}];
  replay = {manual_payment_id: '42', actor_user_id: '12'}; queries = [];
  const response = await post();
  assert.equal(response.status, 200);
  assert.equal((await response.json()).welcomeUrl, null);
  assert.ok(!queries.some(q => /update manual_welcome_tokens/i.test(q.sql)));
  assert.equal((await post('https://example.org', '43')).status, 409);
  replay = null;
});
