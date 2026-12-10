import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_HEADER_CTA,
  HeaderCtaValidationError,
  sanitizeHeaderCta,
} from './header-cta';

test('el botón por defecto apunta al Kit Navidad', () => {
  assert.deepEqual(DEFAULT_HEADER_CTA, {
    label: 'Kit Navidad',
    href: '/regalos/kit-navidad',
    enabled: true,
  });
});

test('normaliza espacios del texto y conserva la ruta interna', () => {
  const result = sanitizeHeaderCta({
    label: '  Kit   Navidad ',
    href: ' /regalos/kit-navidad ',
  });
  assert.equal(result.label, 'Kit Navidad');
  assert.equal(result.href, '/regalos/kit-navidad');
  assert.equal(result.enabled, true);
});

test('respeta el botón desactivado', () => {
  const result = sanitizeHeaderCta({ label: 'Oferta', href: '/tienda', enabled: false });
  assert.equal(result.enabled, false);
});

test('rechaza destinos externos o con doble barra', () => {
  for (const href of ['https://example.com', '//evil.example', 'regalos/kit-navidad', 'javascript:alert(1)']) {
    assert.throws(
      () => sanitizeHeaderCta({ label: 'Oferta', href }),
      HeaderCtaValidationError,
      href,
    );
  }
});

test('rechaza textos inválidos', () => {
  assert.throws(() => sanitizeHeaderCta({ label: 'a', href: '/tienda' }), HeaderCtaValidationError);
  assert.throws(
    () => sanitizeHeaderCta({ label: 'Kit \u2014 Navidad', href: '/tienda' }),
    HeaderCtaValidationError,
  );
  assert.throws(
    () => sanitizeHeaderCta({ label: 'x'.repeat(29), href: '/tienda' }),
    HeaderCtaValidationError,
  );
});
