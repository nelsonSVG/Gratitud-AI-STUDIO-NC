import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  KIT_NAVIDAD,
  GRIND_OPTIONS,
  buildKitOrderMessage,
  formatCop,
  formatCopSpoken,
  getScarcityLine,
} from './data/kit-navidad';
import { VISUAL_ASSETS, assetsByStatus } from './asset-registry';

const ROOT = process.cwd();
const PUBLIC_PREFIX = '/assets/';

test('el precio del kit se publica en pesos colombianos sin decimales', () => {
  assert.equal(formatCop(KIT_NAVIDAD.priceCents), '$199.900');
  assert.equal(formatCopSpoken(KIT_NAVIDAD.priceCents), '199.900 pesos colombianos');
});

test('el nombre comercial es Kit Navidad y la ruta también', () => {
  assert.equal(KIT_NAVIDAD.name, 'Kit Navidad');
  assert.equal(KIT_NAVIDAD.route, '/regalos/kit-navidad');
});

test('la urgencia no inventa stock ni fechas', () => {
  assert.equal(getScarcityLine(), 'Mientras dure la temporada');
  assert.equal(getScarcityLine({ urgency: 'x', unitsLeft: 3, lastOrderDate: null }), 'Quedan 3 kits');
  assert.equal(getScarcityLine({ urgency: 'x', unitsLeft: 1, lastOrderDate: null }), 'Queda 1 kit');
  assert.match(
    getScarcityLine({ urgency: 'x', unitsLeft: null, lastOrderDate: '2026-12-20' }),
    /^Pídelo antes del 20 de diciembre$/,
  );
});

test('el mensaje de pedido conserva cantidad, molienda y datos opcionales', () => {
  const message = buildKitOrderMessage({
    quantity: 2,
    grind: 'espresso',
    fulfillment: 'shipping',
    city: 'Medellín',
    address: 'Calle 10 # 20-30',
  });

  assert.match(message, /Cantidad: 2/);
  assert.match(message, /Café: Molido para espresso portátil/);
  assert.match(message, /Ciudad: Medellín/);
  assert.match(message, /Dirección: Calle 10 # 20-30/);
  assert.match(message, /Entrega: Envío a domicilio/);
  assert.match(message, /envío se paga contra entrega/);
});

test('el mensaje de pedido no incluye campos vacíos', () => {
  const message = buildKitOrderMessage({ quantity: 1, grind: 'grano', fulfillment: 'shipping' });
  assert.doesNotMatch(message, /Ciudad:/);
  assert.doesNotMatch(message, /Dirección:/);
  assert.doesNotMatch(message, /Dedicatoria:/);
});

test('la recogida no pide ciudad ni dirección y muestra el local', () => {
  const message = buildKitOrderMessage({ quantity: 1, grind: 'grano', fulfillment: 'pickup' });
  assert.match(message, /Entrega: Recogida en Gratitud Coffee/);
  assert.doesNotMatch(message, /Recogida en Gratitud, Modelia/);
  assert.match(message, /Lugar: Cra\. 82 #23D-23, Modelia, Bogotá/);
  assert.match(message, /qué día y en qué horario puedo pasar por él/);
  assert.match(message, /al recoger el kit/);
  assert.doesNotMatch(message, /Ciudad:/);
  assert.doesNotMatch(message, /Dirección:/);
});

test('la nota de envío nombra el local y no solo el barrio', () => {
  assert.match(KIT_NAVIDAD.shippingNote, /Recogida sin costo en Gratitud Coffee/);
  assert.doesNotMatch(KIT_NAVIDAD.shippingNote, /Recogida sin costo en Modelia/);
});

test('cada opción de molienda tiene etiqueta y detalle', () => {
  assert.ok(GRIND_OPTIONS.length >= 2);
  for (const option of GRIND_OPTIONS) {
    assert.ok(option.label.length > 0);
    assert.ok(option.detail.length > 0);
  }
});

test('ningún texto público de la oferta usa guion largo', () => {
  const copy = [
    KIT_NAVIDAD.name,
    KIT_NAVIDAD.edition,
    KIT_NAVIDAD.shippingNote,
    KIT_NAVIDAD.whatsappContext,
    ...KIT_NAVIDAD.includes.flatMap((item) => [item.title, item.detail]),
    ...KIT_NAVIDAD.uses.flatMap((use) => [use.title, use.detail]),
    ...KIT_NAVIDAD.steps.flatMap((step) => [step.title, step.detail]),
    ...KIT_NAVIDAD.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(' ');

  assert.doesNotMatch(copy, /\u2014/);
  assert.doesNotMatch(copy, /\u2013/);
});

test('la ruta pública de la oferta existe en el App Router', () => {
  const page = join(ROOT, 'app', '(gratitud)', 'regalos', 'kit-navidad', 'page.tsx');
  assert.ok(existsSync(page), 'Falta app/(gratitud)/regalos/kit-navidad/page.tsx');
});

test('todo recurso en uso existe en disco', () => {
  const inUse = assetsByStatus('en-uso').filter((asset) => asset.path.startsWith(PUBLIC_PREFIX));

  assert.ok(inUse.length > 0);
  for (const asset of inUse) {
    const file = join(ROOT, 'public', asset.path);
    assert.ok(existsSync(file), `Recurso en uso sin archivo: ${asset.path}`);
  }
});

test('los pictogramas declarados existen como webp y conservan su original', () => {
  const pictograms = VISUAL_ASSETS.filter((asset) => asset.kind === 'pictograma');

  assert.ok(pictograms.length >= 23);
  for (const asset of pictograms) {
    const webp = join(ROOT, 'public', asset.path);
    const original = webp.replace('/pictogramas/', '/pictogramas/originales/').replace('.webp', '.png');
    assert.ok(existsSync(webp), `Falta pictograma: ${asset.path}`);
    assert.ok(existsSync(original), `Falta original del pictograma: ${original}`);
  }
});

test('los iconos de línea son SVG originales y están registrados', () => {
  const lineIcons = VISUAL_ASSETS.filter((asset) => asset.id.startsWith('linea-'));

  assert.equal(lineIcons.length, 12);
  for (const icon of lineIcons) {
    assert.equal(icon.format, 'svg');
    assert.equal(icon.origin, 'original');
    assert.ok(existsSync(join(ROOT, 'public', icon.path)), `Falta icono: ${icon.path}`);
  }
});
