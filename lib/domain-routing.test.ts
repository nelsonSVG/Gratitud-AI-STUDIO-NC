import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveSiteRoute } from './domain-routing';

test('Almas serves its brand home and preserves operational paths internally', () => {
  assert.deepEqual(resolveSiteRoute('www.almasengratitud.com', '/'), { kind: 'rewrite', path: '/almas', site: 'almas' });
  for (const path of ['/magia-i', '/arcano-2027', '/api/wompi/eventos', '/bienvenida', '/pago/resultado', '/admin/inscritos']) {
    assert.deepEqual(resolveSiteRoute('almasengratitud.com', path), { kind: 'rewrite', path: `/sites/almas${path}`, site: 'almas' });
  }
});

test('Coffee never dispatches its APIs or administration into the course module', () => {
  for (const path of ['/', '/api/wompi/webhook', '/api/admin/login', '/admin/catalogo']) {
    assert.deepEqual(resolveSiteRoute('www.gratitud.shop', path), { kind: 'next', site: 'gratitud' });
  }
});

test('Internal namespace cannot be requested directly on any host', () => {
  for (const host of ['www.gratitud.shop', 'www.almasengratitud.com', 'attacker.example']) {
    assert.deepEqual(resolveSiteRoute(host, '/sites/almas/api/admin/users'), { kind: 'not-found' });
  }
});

test('Cross-domain legacy links retain the destination page', () => {
  assert.deepEqual(resolveSiteRoute('gratitud.shop', '/almas/servicios'), {
    kind: 'redirect', url: 'https://www.almasengratitud.com/servicios',
  });
  assert.deepEqual(resolveSiteRoute('www.almasengratitud.com', '/almas/servicios'), {
    kind: 'redirect', url: 'https://www.almasengratitud.com/servicios',
  });
});

test('Sobre mí reemplaza a Felipe con redirección permanente', () => {
  assert.deepEqual(resolveSiteRoute('www.almasengratitud.com', '/sobre-mi'), {
    kind: 'rewrite', path: '/almas/sobre-mi', site: 'almas',
  });
  assert.deepEqual(resolveSiteRoute('www.almasengratitud.com', '/felipe'), {
    kind: 'redirect', url: 'https://www.almasengratitud.com/sobre-mi',
  });
  assert.deepEqual(resolveSiteRoute('gratitud.shop', '/almas/felipe'), {
    kind: 'redirect', url: 'https://www.almasengratitud.com/sobre-mi',
  });
  assert.deepEqual(resolveSiteRoute('www.almasengratitud.com', '/almas/felipe'), {
    kind: 'redirect', url: 'https://www.almasengratitud.com/sobre-mi',
  });
});

test('Unknown hosts cannot select an Almas operational tenant', () => {
  assert.deepEqual(resolveSiteRoute('almasengratitud.com.evil.example', '/api/pagos/iniciar'), { kind: 'next', site: 'gratitud' });
});

test('Almas chat uses the shared brand-aware handler, not a missing course route', () => {
  assert.deepEqual(resolveSiteRoute('www.almasengratitud.com', '/api/chat'), { kind: 'next', site: 'almas' });
});

test('Local Almas preview exposes the complete course only in development', () => {
  assert.deepEqual(resolveSiteRoute('almas.localhost:3033', '/magia-i', true), {
    kind: 'rewrite', site: 'almas', path: '/sites/almas/magia-i',
  });
  assert.deepEqual(resolveSiteRoute('almas.localhost:3033', '/admin/inscritos', true), {
    kind: 'rewrite', site: 'almas', path: '/sites/almas/admin/inscritos',
  });
  assert.deepEqual(resolveSiteRoute('almas.localhost:3033', '/magia-i'), {
    kind: 'next', site: 'gratitud',
  });
});
