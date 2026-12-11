import assert from 'node:assert/strict';
import test from 'node:test';
import { buildKitOrderEmail } from './gratitud';
import { quoteKit, type CatalogPrice } from '../funnel/kit-offer';

const prices = new Map<string, CatalogPrice>([
  ['ancestros-blend', { slug: 'ancestros-blend', name: 'Ancestros', presentation: '250 g', priceCents: 4_500_000 }],
  ['golden-blend', { slug: 'golden-blend', name: 'Golden', presentation: '250 g', priceCents: 6_000_000 }],
]);

const quote = quoteKit(
  { quantity: 1, coffeeSlug: 'golden-blend', extras: [], upsellSlug: null },
  {
    kitPriceCents: 19_990_000,
    includedCoffeeCents: 4_500_000,
    includedCoffeeSlug: 'ancestros-blend',
    prices,
  },
);

const base = {
  orderCode: 'KIT-261210-AB12',
  quote,
  customerName: 'Ana <b>QA</b>',
  customerPhone: '3001234567',
  customerEmail: 'ana@example.com',
  fulfillment: 'pickup' as const,
  city: 'Bogotá',
  address: 'Cra. 82 #23D-23',
  grindLabel: 'Molido',
  paymentMethod: 'whatsapp' as const,
};

test('el correo incluye el código, el total y la diferencia del cambio', () => {
  const email = buildKitOrderEmail(base);
  assert.match(email.subject, /KIT-261210-AB12/);
  assert.match(email.subject, /214\.900/);
  assert.match(email.html, /diferencia/);
  assert.match(email.text, /Total productos: \$/);
});

test('el correo escapa el nombre del cliente', () => {
  const email = buildKitOrderEmail(base);
  assert.match(email.html, /Ana &lt;b&gt;QA&lt;\/b&gt;/);
  assert.doesNotMatch(email.html, /<b>QA<\/b>/);
});
