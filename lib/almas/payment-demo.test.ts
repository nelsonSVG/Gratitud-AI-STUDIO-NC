import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolvePaymentResult, isDemoReference} from './payment-demo';
import {canEditSettings, canPreviewPayment} from './user-auth';

test('payment previews allow docentes without granting settings access', () => {
  for (const role of ['owner', 'admin', 'editor', 'docente']) assert.equal(canPreviewPayment(role), true);
  for (const role of ['viewer', 'unknown', undefined]) assert.equal(canPreviewPayment(role), false);
  assert.equal(canEditSettings('docente'), false);
});

test('public demo references never fetch a payment or expose a group', async () => {
  for (const ref of ['magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado']) {
    let queried = false;
    const result = await resolvePaymentResult(ref, async () => {
      queried = true;
      return {plan: 'full', amount_in_cents: 100, status: 'APPROVED'};
    });
    assert.equal(result, null);
    assert.equal(queried, false);
    assert.equal(isDemoReference(ref), true);
  }
});

test('ordinary references still resolve normally', async () => {
  const payment = {plan: 'full', amount_in_cents: 100, status: 'APPROVED'};
  assert.deepEqual(await resolvePaymentResult('magia-12345678', async () => payment), payment);
  assert.equal(isDemoReference('magia-12345678'), false);
});

test('dashboard and enrollment queries exclude legacy demo rows', () => {
  for (const file of ['app/sites/almas/admin/(panel)/page.tsx', 'app/sites/almas/admin/(panel)/inscritos/page.tsx']) {
    const source = readFileSync(file, 'utf8');
    assert.match(source, /magia-demo-aprobado/);
    assert.match(source, /magia-demo-pendiente/);
    assert.match(source, /magia-demo-declinado/);
  }
});

test('preview is protected by active session and preview role and uses no real group link', () => {
  const preview = readFileSync('app/sites/almas/admin/(panel)/vista-pago/page.tsx', 'utf8');
  assert.match(preview, /getSession/);
  assert.match(preview, /canPreviewPayment/);
  const result = readFileSync('components/almas/magia/PaymentResult.tsx', 'utf8');
  assert.match(result, /preview\s*\?\s*['"]#['"]/);
});
