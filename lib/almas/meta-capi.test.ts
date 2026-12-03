import test from 'node:test';
import assert from 'node:assert/strict';
import {sendPurchaseEvent} from './meta-capi';

test('CAPI permanece suspendida incluso con token y datos completos', async () => {
  const originalToken = process.env.ALMAS_META_CAPI_TOKEN;
  const originalFetch = globalThis.fetch;
  process.env.ALMAS_META_CAPI_TOKEN = 'capi_dummy';
  let calls = 0;
  globalThis.fetch = (async () => { calls++; return Response.json({}); }) as typeof fetch;
  try {
    const input = {
      eventId: 'tx-123', valueCOP: 47400, email: 'test@example.org',
      fullName: 'Prueba', clientIp: '10.0.0.1', userAgent: 'TestAgent',
      sourceUrl: 'https://example.org/pago/resultado?ref=test',
    };
    const result = await sendPurchaseEvent(input);
    assert.deepEqual(result, {sent: false, reason: 'suspended'});
    assert.equal(calls, 0);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalToken === undefined) delete process.env.ALMAS_META_CAPI_TOKEN;
    else process.env.ALMAS_META_CAPI_TOKEN = originalToken;
  }
});
