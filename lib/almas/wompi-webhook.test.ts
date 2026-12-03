import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Pool} from 'pg';
import {POST} from '../../app/sites/almas/api/wompi/eventos/route';

test('solo envía bienvenida cuando la actualización validada afecta la inscripción', async () => {
  const originalEnv = {...process.env};
  const originalFetch = globalThis.fetch;
  const originalQuery = Pool.prototype.query;
  process.env.ALMAS_WOMPI_EVENTS_SECRET = 'test_events_dummy';
  process.env.ALMAS_WOMPI_PRIVATE_KEY = 'prv_test_dummy';
  process.env.ALMAS_WOMPI_ENVIRONMENT = 'sandbox';
  process.env.ALMAS_DATABASE_URL = 'postgres://unused';
  process.env.ALMAS_RESEND_API_KEY = 'dummy';
  process.env.ALMAS_RESEND_FROM = 'test@example.com';
  process.env.ALMAS_META_CAPI_TOKEN = 'capi_dummy';

  let applicable = false;
  let applied = false;
  let sent = false;
  let deliveries = 0;
  let capiCalls = 0;
  try {
    Pool.prototype.query = (async (sql: string) => {
      if (sql.startsWith('UPDATE course_payment_attempts SET status')) {
        if (applicable && !applied) {
          applied = true;
          return {rowCount: 1, rows: []};
        }
        return {rowCount: 0, rows: []};
      }
      if (sql.startsWith('select full_name')) return {rows: [{full_name: 'Prueba', email: 'test@example.com', plan: 'full', email_sent_at: sent ? new Date() : null}]};
      if (sql.startsWith('select session_price')) return {rows: []};
      if (sql.startsWith('update course_payment_attempts set email_sent_at')) {
        sent = true;
        return {rowCount: 1, rows: []};
      }
      throw new Error(`Consulta inesperada: ${sql}`);
    }) as typeof Pool.prototype.query;
    globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
      if (String(input).startsWith('https://sandbox.wompi.co/')) {
        return Response.json({data: {id: 'tx-1', reference: 'ref-1', status: 'APPROVED', currency: 'COP', amount_in_cents: 100}});
      }
      if (String(input).startsWith('https://graph.facebook.com/')) {
        capiCalls++;
        return Response.json({events_received: 1});
      }
      if (String(input) === 'https://api.resend.com/emails') {
        deliveries++;
        return Response.json({id: 'email-1'});
      }
      throw new Error('Red inesperada');
    }) as typeof fetch;
    const timestamp = 123;
    const checksum = createHash('sha256').update(`tx-1${timestamp}test_events_dummy`).digest('hex');
    const event = {event: 'transaction.updated', environment: 'test', data: {transaction: {id: 'tx-1'}}, timestamp, signature: {properties: ['transaction.id'], checksum}};
    const invoke = () => POST(new Request('http://localhost/api/wompi/eventos', {method: 'POST', body: JSON.stringify(event)}));

    assert.equal((await invoke()).status, 200);
    assert.equal(deliveries, 0, 'no debe enviar si la actualización no coincidió');
    applicable = true;
    assert.equal((await invoke()).status, 200);
    assert.equal(deliveries, 1, 'debe enviar cuando la actualización coincide');
    assert.equal(capiCalls, 0, 'no debe enviar Purchase a Meta');
    assert.equal((await invoke()).status, 200);
    assert.equal(deliveries, 1, 'un reintento posterior no debe reenviar un correo marcado');
    assert.equal(capiCalls, 0, 'un reintento tampoco debe enviar Purchase');
  } finally {
    process.env = originalEnv;
    globalThis.fetch = originalFetch;
    Pool.prototype.query = originalQuery;
  }
});
