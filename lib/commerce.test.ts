import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { INITIAL_COFFEES } from './data/coffees';
import {
  GRIND_TECHNIQUES,
  buildBagOrderWhatsAppMessage,
  buildCoffeeOrderWhatsAppUrl,
  buildOrderLineId,
  formatCoffeeFormatSummary,
} from './commerce';
import {
  buildWompiCheckoutDraft,
  computeWompiIntegritySignature,
  verifyWompiWebhookChecksum,
} from './wompi';

test('Formato de molienda y técnica de extracción construyen mensaje prellenado hacia WhatsApp de Felipe', () => {
  const samsara = INITIAL_COFFEES[0];

  assert.equal(formatCoffeeFormatSummary('en-grano'), 'En grano entero');
  assert.match(formatCoffeeFormatSummary('molido', 'v60-origami'), /Molido para Métodos filtrados/);

  const url = buildCoffeeOrderWhatsAppUrl({
    coffee: samsara,
    beanFormat: 'molido',
    grindTechniqueId: 'espresso',
    quantity: 2,
    notes: 'Entrega en Modelia',
  });

  assert.ok(url.startsWith('https://wa.me/573184796097?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('SAMSARA'));
  assert.ok(decoded.includes('2 bolsas'));
  assert.ok(decoded.includes('Molido para Máquina Espresso'));
  assert.ok(decoded.includes('Molienda fina'));
  assert.ok(decoded.includes('Entrega en Modelia'));
  assert.ok(decoded.includes('samsara-ombligon'));
});

test('Las 7 técnicas de molienda cubren métodos filtrados, espresso, inmersión y cold brew', () => {
  assert.equal(GRIND_TECHNIQUES.length, 7);
  assert.equal(buildOrderLineId('samsara-ombligon', 'en-grano'), 'samsara-ombligon::en-grano');
  assert.equal(
    buildOrderLineId('samsara-ombligon', 'molido', 'prensa-francesa'),
    'samsara-ombligon::molido::prensa-francesa'
  );
});

test('Mensaje consolidado de pedido combina cafés con molienda específica y Meditation Kit', () => {
  const msg = buildBagOrderWhatsAppMessage([
    {
      lineId: 'ancestros-blend::en-grano',
      productType: 'coffee',
      productId: 'ancestros-blend',
      title: 'Ancestros',
      subtitle: 'Natural Pink Bourbon · Natural Caturra',
      presentation: '250g',
      beanFormat: 'en-grano',
      quantity: 1,
    },
    {
      lineId: 'dharma-geisha::molido::v60-origami',
      productType: 'coffee',
      productId: 'dharma-geisha',
      title: 'DHARMA',
      subtitle: 'Geisha',
      presentation: '250g',
      beanFormat: 'molido',
      grindTechniqueId: 'v60-origami',
      quantity: 2,
    },
    {
      lineId: 'meditation-kit',
      productType: 'meditation-kit',
      productId: 'meditation-kit',
      title: 'Meditation Kit',
      subtitle: 'Edición ritual de 7 elementos',
      presentation: 'Caja ritual',
      quantity: 1,
    },
  ]);

  assert.ok(msg.includes('1. Ancestros (250g) x1 | En grano entero'));
  assert.ok(msg.includes('2. DHARMA (250g) x2 | Molido para Métodos filtrados (V60 / Origami / Chemex)'));
  assert.ok(msg.includes('3. Meditation Kit (Caja ritual) x1'));
});

test('Firma de integridad y validación webhook Wompi cumplen contrato SHA-256', () => {
  const sig = computeWompiIntegritySignature({
    reference: 'GRATITUD-TEST-001',
    amountInCents: 6500000,
    currency: 'COP',
    integritySecret: 'test_integrity_secret',
  });
  assert.equal(sig.length, 64);

  const txId = '1234-tx-abc';
  const status = 'APPROVED';
  const amount = 6500000;
  const timestamp = 1764700000;
  const eventsSecret = 'test_events_secret';
  const checksum = createHash('sha256')
    .update(`${txId}${status}${amount}${timestamp}${eventsSecret}`, 'utf8')
    .digest('hex');

  const valid = verifyWompiWebhookChecksum(
    {
      event: 'transaction.updated',
      data: {
        transaction: {
          id: txId,
          status,
          reference: 'GRATITUD-TEST-001',
          amount_in_cents: amount,
          currency: 'COP',
        },
      },
      signature: {
        properties: ['transaction.id', 'transaction.status', 'transaction.amount_in_cents'],
        checksum,
      },
      timestamp,
    },
    eventsSecret
  );
  assert.equal(valid, true);

  const tampered = verifyWompiWebhookChecksum(
    {
      event: 'transaction.updated',
      data: {
        transaction: {
          id: txId,
          status: 'DECLINED',
          reference: 'GRATITUD-TEST-001',
          amount_in_cents: amount,
          currency: 'COP',
        },
      },
      signature: {
        properties: ['transaction.id', 'transaction.status', 'transaction.amount_in_cents'],
        checksum,
      },
      timestamp,
    },
    eventsSecret
  );
  assert.equal(tampered, false);

  const draft = buildWompiCheckoutDraft([
    {
      lineId: 'samsara-ombligon::molido::espresso',
      productType: 'coffee',
      productId: 'samsara-ombligon',
      title: 'SAMSARA',
      subtitle: 'Ombligón',
      presentation: '250g',
      beanFormat: 'molido',
      grindTechniqueId: 'espresso',
      quantity: 1,
    },
  ]);
  assert.equal(draft.currency, 'COP');
  assert.equal(draft.pricingStatus, 'pending_commercial_prices');
  assert.equal(draft.items[0].grindTechniqueId, 'espresso');
});
