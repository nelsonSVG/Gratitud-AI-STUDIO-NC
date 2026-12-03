import {strict as assert} from 'node:assert';
import {test} from 'node:test';

const sessionPath = require.resolve('./session');
const dbPath = require.resolve('./db');
const emailPath = require.resolve('./email');
require(sessionPath);
require(dbPath);
require(emailPath);
let mailResult = true;
let mailCalls = 0;
require.cache[emailPath]!.exports = {sendEmail: async () => { mailCalls++; return mailResult; }};
process.env.ALMAS_APP_URL = 'https://example.org';
let actor: {id: string; role: string} | null = {id: '12', role: 'owner'};
let queries: {sql: string; values: unknown[]}[] = [];
let queryOverride: ((sql: string, values: unknown[]) => Promise<{rows: Record<string, unknown>[]}>) | null = null;
require.cache[sessionPath]!.exports = {getSession: async () => actor};
require.cache[dbPath]!.exports = {database: () => ({
  query: async (sql: string, values: unknown[]) => {
    queries.push({sql, values});
    if (queryOverride) return queryOverride(sql, values);
    return {rows: [{id: '42'}]};
  },
})};
const {POST} = require('../../app/sites/almas/api/admin/manual-payments/route');

const valid = {fullName: 'Ana Pérez', email: '', phone: '', plan: 'full', amountCop: 44000, method: 'BRE_B', verified: true, testMode: false, idempotencyKey: '2c7e98d1-1020-46c4-9eb5-1c1a42a25591'};
async function post(body: object) {
  return POST(new Request('http://localhost/api/admin/manual-payments', {method: 'POST', body: JSON.stringify(body)}));
}

test('requires a current authorized user', async () => {
  for (const user of [null, {id: '2', role: 'editor'}, {id: '3', role: 'viewer'}]) {
    actor = user;
    queries = [];
    assert.equal((await post(valid)).status, user ? 403 : 401);
    assert.equal(queries.length, 0);
  }
});

test('email reports provider acceptance or failure and persists the result', async () => {
  actor = {id: '12', role: 'owner'};
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  try {
    for (const sent of [true, false]) {
      mailResult = sent;
      queries = [];
      mailCalls = 0;
      const response = await post({...valid, email: 'ana@example.org'});
      const body = await response.json();
      assert.equal(body.emailStatus, sent ? 'accepted' : 'failed');
      assert.equal(mailCalls, 1);
      assert.equal(queries[1].values[0], body.emailStatus);
    }
    mailCalls = 0;
    await post({...valid, email: 'ana@example.org', testMode: true});
    assert.equal(mailCalls, 0);
  } finally {
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});

test('requires explicit verification and validates fields without writing', async () => {
  actor = {id: '12', role: 'owner'};
  for (const change of [{verified: false}, {verified: 'true'}, {fullName: ' '}, {email: 'bad'}, {phone: 'x'.repeat(81)}, {plan: 'invalid'}, {amountCop: 0}, {amountCop: -1}, {amountCop: 1.5}, {amountCop: '0'}, {method: ''}, {testMode: 'false'}]) {
    queries = [];
    assert.equal((await post({...valid, ...change})).status, 400);
    assert.equal(queries.length, 0);
  }
});

test('test mode never writes and returns a simulation', async () => {
  actor = {id: '12', role: 'docente'};
  queries = [];
  const response = await post({...valid, testMode: true});
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {ok: true, testMode: true, welcomeUrl: null, whatsappMessage: null, emailStatus: 'not_configured'});
  assert.equal(queries.length, 0);
});

test('authorized roles create approved manual entries with actor and paid amount', async () => {
  for (const role of ['owner', 'admin', 'docente']) {
    actor = {id: '12', role};
    queries = [];
    const response = await post(valid);
    assert.equal(response.status, 201);
    const body = await response.json();
    assert.equal(body.id, '42');
    assert.match(body.welcomeUrl, /^https:\/\/example.org\/bienvenida\?token=[A-Za-z0-9_-]{43}$/);
    assert.equal(body.emailStatus, 'not_configured');
    assert.ok(body.whatsappMessage.includes(body.welcomeUrl));
    assert.match(body.whatsappMessage, /Hola Ana Pérez,/);
    assert.equal(queries.length, 1);
    assert.match(queries[0].sql, /insert into manual_payments/i);
    assert.match(queries[0].sql, /APPROVED/);
    assert.ok(queries[0].values.includes('12'));
    assert.ok(queries[0].values.includes(4400000));
    assert.ok(queries[0].values.includes(null));
    assert.ok(!queries[0].values.includes(new URL(body.welcomeUrl).searchParams.get('token')));
  }
});

test('WhatsApp greeting strips control characters from the name', async () => {
  actor = {id: '12', role: 'owner'};
  const response = await post({...valid, fullName: 'Ana\nPérez'});
  const body = await response.json();
  assert.match(body.whatsappMessage, /Hola Ana Pérez,/);
});

test('requires a UUID idempotency key for real requests', async () => {
  actor = {id: '12', role: 'owner'};
  queries = [];
  assert.equal((await post({...valid, idempotencyKey: 'invalid'})).status, 400);
  assert.equal(queries.length, 0);
});

test('concurrent retries create and send only once, and changed payload conflicts', async () => {
  actor = {id: '12', role: 'owner'};
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  mailCalls = 0;
  let stored: {id: string; fingerprint: unknown} | null = null;
  let inserts = 0;
  queryOverride = async (sql, values) => {
    if (/insert into manual_payments/i.test(sql)) {
      if (stored) return {rows: []};
      stored = {id: '42', fingerprint: values[9]};
      inserts++;
      return {rows: [{id: '42'}]};
    }
    if (/select [\s\S]*fingerprint/i.test(sql)) return {rows: stored ? [stored] : []};
    return {rows: []};
  };
  try {
    const payload = {...valid, email: 'ana@example.org'};
    const responses = await Promise.all([post(payload), post(payload)]);
    assert.deepEqual(responses.map(r => r.status).sort(), [200, 201]);
    const replay = await responses.find(r => r.status === 200)!.json();
    assert.equal(replay.welcomeUrl, null);
    assert.match(replay.message, /recuperar|regenerar/i);
    assert.equal(mailCalls, 1);
    assert.equal(inserts, 1);
    assert.equal((await post({...payload, amountCop: 1})).status, 409);
    assert.equal(mailCalls, 1);
    assert.equal(inserts, 1);
  } finally {
    queryOverride = null;
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});
