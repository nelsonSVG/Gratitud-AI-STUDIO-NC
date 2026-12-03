import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isPixelRoute, parseMarketingConsent, META_PIXEL_ID, ensurePixelLoaded, trackEvent, trackPageView} from './meta-pixel';

test('only explicit saved choices are recognized', () => {
  assert.equal(parseMarketingConsent(null), null);
  assert.equal(parseMarketingConsent('true'), null);
  assert.equal(parseMarketingConsent('accepted'), 'accepted');
  assert.equal(parseMarketingConsent('rejected'), 'rejected');
});

test('pixel id belongs to Almas en Gratitud dataset', () => {
  assert.equal(META_PIXEL_ID, '2192040231348626');
});

test('only start and arcano routes are measured', () => {
  assert.equal(isPixelRoute('/magia-i'), true);
  assert.equal(isPixelRoute('/magia-i?ref=secret'), false);
  assert.equal(isPixelRoute('/'), true);
  assert.equal(isPixelRoute('/arcano-2027'), true);
  for (const path of [
    '/admin',
    '/admin/vista-pago',
    '/admin/configuracion',
    '/pago/resultado?ref=magia-demo-aprobado',
    '/bienvenida?token=abc',
    '/bienvenida-prueba?token=abc',
    '/demo',
    '/?ref=secret',
  ]) {
    assert.equal(isPixelRoute(path), false, path);
  }
  assert.equal(isPixelRoute('/arcano-2027#email'), true);
  assert.equal(isPixelRoute('/?utm_source=meta&fbclid=abc'), true);
});

test('suspension blocks all events even when fbq already exists', () => {
  const calls: unknown[][] = [];
  (globalThis as {fbq?: unknown}).fbq = (...args: unknown[]) => calls.push(args);
  try {
    trackPageView();
    for (const event of ['Lead', 'ViewContent', 'InitiateCheckout', 'Purchase']) trackEvent(event, {content_name: 'test'});
    assert.deepEqual(calls, []);
    delete (globalThis as {fbq?: unknown}).fbq;
    trackPageView();
    assert.equal(calls.length, 0);
  } finally {
    delete (globalThis as {fbq?: unknown}).fbq;
  }
});

test('suspension never loads or initializes pixel', () => {
  const originalWindow = (globalThis as {window?: unknown}).window;
  const originalDocument = (globalThis as {document?: unknown}).document;
  let created = 0;
  (globalThis as {window?: unknown}).window = {};
  (globalThis as {document?: unknown}).document = {createElement: () => { created++; return {}; }, head: {appendChild: () => {}}};
  try {
    ensurePixelLoaded();
    assert.equal(created, 0);
    assert.equal((globalThis as {fbq?: unknown}).fbq, undefined);
  } finally {
    if (originalWindow === undefined) delete (globalThis as {window?: unknown}).window;
    else (globalThis as {window?: unknown}).window = originalWindow;
    if (originalDocument === undefined) delete (globalThis as {document?: unknown}).document;
    else (globalThis as {document?: unknown}).document = originalDocument;
    delete (globalThis as {fbq?: unknown}).fbq;
    delete (globalThis as {_fbq?: unknown})._fbq;
  }
});
