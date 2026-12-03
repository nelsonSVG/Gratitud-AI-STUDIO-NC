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
let lastMail: {to: string; subject: string; html: string} | null = null;
require.cache[emailPath]!.exports = {sendEmail: async (input: {to: string; subject: string; html: string}) => { mailCalls++; lastMail = input; return mailResult; }};
process.env.ALMAS_APP_URL = 'https://example.org';
let actor: {id: string; role: string} | null = {id: '12', role: 'owner'};
let queries: {sql: string; values: unknown[]}[] = [];
let queryOverride: ((sql: string, values: unknown[]) => Promise<{rows: Record<string, unknown>[]}> | {rows: Record<string, unknown>[]}) | null = null;
require.cache[sessionPath]!.exports = {getSession: async () => actor};
require.cache[dbPath]!.exports = {database: () => ({
  query: async (sql: string, values: unknown[]) => {
    queries.push({sql, values});
    if (queryOverride) return await queryOverride(sql, values);
    return {rows: [{recipient_email: 'test@example.org'}]};
  },
})};
const {POST} = require('../../app/sites/almas/api/admin/manual-test-welcome/route');

const key = '9f1c2d34-56a7-48b9-8c0d-1e2f3a4b5c6d';
const valid = {recipientName: 'Prueba', recipientEmail: 'prueba@example.org', plan: 'session', includeGroup: true, confirmed: true, idempotencyKey: key};
function post(body: object, origin = 'https://example.org') {
  return POST(new Request('https://example.org/api/admin/manual-test-welcome', {method: 'POST', headers: {origin}, body: JSON.stringify(body)}));
}

test('requires a current authorized user without touching the database', async () => {
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  try {
    for (const user of [null, {id: '2', role: 'editor'}, {id: '3', role: 'viewer'}]) {
      actor = user;
      queries = [];
      assert.equal((await post(valid)).status, user ? 403 : 401);
      assert.equal(queries.length, 0);
    }
  } finally {
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});

test('rejects requests from an untrusted origin', async () => {
  actor = {id: '12', role: 'owner'};
  queries = [];
  assert.equal((await post(valid, 'https://evil.example')).status, 403);
  assert.equal(queries.length, 0);
});

test('rejects missing confirmation or invalid email without writing', async () => {
  actor = {id: '12', role: 'owner'};
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  try {
    queries = [];
    mailCalls = 0;
    for (const body of [{...valid, confirmed: false}, {...valid, recipientEmail: 'no-es-correo'}, {...valid, idempotencyKey: 'no-uuid'}]) {
      const response = await post(body);
      assert.equal(response.status, 400);
    }
    assert.equal(queries.length, 0);
    assert.equal(mailCalls, 0);
  } finally {
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});

test('stops at the daily quota without creating or sending', async () => {
  actor = {id: '12', role: 'owner'};
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  try {
    queries = [];
    mailCalls = 0;
    queryOverride = async (sql) => (/count/i.test(sql) ? {rows: [{count: 10}]} : {rows: []});
    const response = await post(valid);
    assert.equal(response.status, 429);
    assert.equal(mailCalls, 0);
    assert.ok(!queries.some(q => /insert into manual_test_welcome/i.test(q.sql)));
  } finally {
    queryOverride = null;
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});

test('sends a clearly marked test email with the welcome link but never the group link', async () => {
  actor = {id: '12', role: 'owner'};
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  try {
    queries = [];
    mailCalls = 0;
    lastMail = null;
    queryOverride = async (sql) => (/count/i.test(sql) ? {rows: [{count: 0}]} : {rows: [{recipient_email: 'prueba@example.org'}]});
    const response = await post(valid);
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.ok, true);
    assert.equal(body.emailStatus, 'accepted');
    assert.equal(mailCalls, 1);
    const sentMail = lastMail as {to: string; subject: string; html: string} | null;
    assert.ok(sentMail);
    assert.ok(sentMail.subject.includes('PRUEBA'));
    assert.ok(sentMail.html.includes('/bienvenida-prueba?token='));
    assert.ok(!sentMail.html.includes('chat.whatsapp.com'));
    const insert = queries.find(q => /insert into manual_test_welcome/i.test(q.sql));
    assert.ok(insert);
    assert.equal(insert.values[4], true);
    assert.ok(typeof body.welcomeUrl === 'string' && body.welcomeUrl.includes('/bienvenida-prueba?token='));
    const update = queries.find(q => /update manual_test_welcome set email_status/i.test(q.sql));
    assert.ok(update);
    assert.equal(update.values[0], 'accepted');
  } finally {
    queryOverride = null;
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});

test('group link appears on the page data only when explicitly included', async () => {
  actor = {id: '12', role: 'owner'};
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  try {
    queries = [];
    queryOverride = async (sql) => (/count/i.test(sql) ? {rows: [{count: 0}]} : {rows: [{recipient_email: 'prueba@example.org'}]});
    const response = await post({...valid, includeGroup: false});
    assert.equal(response.status, 201);
    const insert = queries.find(q => /insert into manual_test_welcome/i.test(q.sql));
    assert.ok(insert);
    assert.equal(insert.values[4], false);
  } finally {
    queryOverride = null;
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});

test('a repeated idempotency key returns the replay notice without sending', async () => {
  actor = {id: '12', role: 'owner'};
  process.env.ALMAS_RESEND_API_KEY = 'test-only';
  process.env.ALMAS_RESEND_FROM = 'test@example.org';
  try {
    queries = [];
    mailCalls = 0;
    queryOverride = async (sql) => (/count/i.test(sql)
      ? {rows: [{count: 0}]}
      : /insert into manual_test_welcome/i.test(sql) ? {rows: []} : {rows: []});
    const response = await post(valid);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.replay, true);
    assert.equal(body.welcomeUrl, null);
    assert.equal(mailCalls, 0);
  } finally {
    queryOverride = null;
    delete process.env.ALMAS_RESEND_API_KEY;
    delete process.env.ALMAS_RESEND_FROM;
  }
});
