import assert from 'node:assert/strict';
import test from 'node:test';
import type { NextRequest } from 'next/server';
import { POST } from '../app/api/wompi/checkout-intent/route';

function checkoutRequest(body: unknown): NextRequest {
  return new Request('http://localhost/api/wompi/checkout-intent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }) as NextRequest;
}

test('checkout stays on WhatsApp with configured keys and a client-supplied amount', async (t) => {
  const dummyEnvironment = {
    NEXT_PUBLIC_WOMPI_PUBLIC_KEY: 'pub_test_dummy_release',
    WOMPI_INTEGRITY_SECRET: 'dummy_release_integrity',
    WOMPI_EVENTS_SECRET: 'dummy_release_events',
    WOMPI_ENV: 'production',
  };
  const previousEnvironment = Object.fromEntries(
    Object.keys(dummyEnvironment).map((key) => [key, process.env[key]])
  );
  t.after(() => {
    for (const [key, value] of Object.entries(previousEnvironment)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  Object.assign(process.env, dummyEnvironment);

  const response = await POST(checkoutRequest({
    items: [{
      lineId: 'test-coffee::en-grano',
      productType: 'coffee',
      productId: 'test-coffee',
      title: 'Café de prueba',
      subtitle: 'Prueba local',
      presentation: '250 g',
      beanFormat: 'en-grano',
      quantity: 2,
    }],
    amountInCents: 100,
    customerNote: 'Confirmar disponibilidad',
  }));
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.mode, 'whatsapp_confirmation');
  assert.equal(body.wompiReady, false);
  assert.equal(body.draft.amountInCents, null);
  assert.equal(body.draft.pricingStatus, 'pending_commercial_prices');
  assert.equal(body.draft.items[0].quantity, 2);
  assert.equal('integritySignature' in body.draft, false);
  assert.equal('publicKey' in body, false);
  const fallback = new URL(body.whatsappFallbackUrl);
  assert.equal(fallback.hostname, 'wa.me');
  assert.match(fallback.searchParams.get('text') ?? '', /Confirmar disponibilidad/);
});

test('checkout rejects missing, malformed or empty item collections', async () => {
  for (const items of [undefined, null, {}, 'invalid', []]) {
    const response = await POST(checkoutRequest({ items }));
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(typeof body.error, 'string');
    assert.equal('draft' in body, false);
  }
});
