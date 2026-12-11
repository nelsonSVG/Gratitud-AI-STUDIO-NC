import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildQuoteMessage,
  quoteKit,
  type CatalogPrice,
  type QuoteContext,
} from './kit-offer';

const price = (slug: string, name: string, priceCents: number): CatalogPrice => ({
  slug,
  name,
  presentation: '250 g',
  priceCents,
});

const prices = new Map<string, CatalogPrice>([
  ['ancestros-blend', price('ancestros-blend', 'Ancestros', 4_500_000)],
  ['golden-blend', price('golden-blend', 'Golden', 6_000_000)],
  ['asis-blend', price('asis-blend', 'Asis', 6_000_000)],
  ['samsara-ombligon', price('samsara-ombligon', 'Samsara', 7_500_000)],
  ['competencia-geisha', price('competencia-geisha', 'Geisha', 17_500_000)],
]);

const context: QuoteContext = {
  kitPriceCents: 19_990_000,
  includedCoffeeCents: 4_500_000,
  includedCoffeeSlug: 'ancestros-blend',
  prices,
};

test('el kit solo cuesta el precio base por la cantidad', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [], upsellSlug: null },
    context,
  );
  assert.equal(quote.totalCents, 19_990_000);
  assert.equal(quote.lines.length, 1);
});

test('cambiar a un café más caro cobra solo la diferencia', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: 'golden-blend', extras: [], upsellSlug: null },
    context,
  );
  assert.equal(quote.totalCents, 19_990_000 + 1_500_000);
  assert.equal(quote.lines[1].kind, 'swap');
});

test('elegir Ancestros no genera línea de cambio', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: 'ancestros-blend', extras: [], upsellSlug: null },
    context,
  );
  assert.equal(quote.lines.length, 1);
  assert.equal(quote.totalCents, 19_990_000);
});

test('la diferencia de cambio se multiplica por la cantidad de kits', () => {
  const quote = quoteKit(
    { quantity: 2, coffeeSlug: 'samsara-ombligon', extras: [], upsellSlug: null },
    context,
  );
  assert.equal(quote.totalCents, 19_990_000 * 2 + 3_000_000 * 2);
});

test('las bolsas extra suman por cantidad y se pueden combinar', () => {
  const quote = quoteKit(
    {
      quantity: 1,
      coffeeSlug: null,
      extras: [
        { slug: 'golden-blend', name: 'Golden', quantity: 2 },
        { slug: 'asis-blend', name: 'Asis', quantity: 1 },
      ],
      upsellSlug: null,
    },
    context,
  );
  assert.equal(quote.totalCents, 19_990_000 + 12_000_000 + 6_000_000);
});

test('una bolsa extra en cero no aparece', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 0 }], upsellSlug: null },
    context,
  );
  assert.equal(quote.lines.length, 1);
});

test('el upsell suma una unidad y rechazarlo no toca el resto', () => {
  const accepted = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 1 }], upsellSlug: 'competencia-geisha' },
    context,
  );
  const declined = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 1 }], upsellSlug: null },
    context,
  );
  assert.equal(accepted.totalCents - declined.totalCents, 17_500_000);
  assert.equal(declined.totalCents, 19_990_000 + 6_000_000);
});

test('un café desconocido no rompe la cotización', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: 'no-existe', extras: [{ slug: 'tampoco', name: 'X', quantity: 3 }], upsellSlug: 'nada' },
    context,
  );
  assert.equal(quote.totalCents, 19_990_000);
});

test('el mensaje incluye el total y aclara que la taza no está incluida', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [], upsellSlug: null },
    context,
  );
  const message = buildQuoteMessage(quote, {
    fulfillment: 'pickup',
    grindLabel: 'En grano',
  });
  assert.match(message, /taza no está incluida/);
  assert.match(message, /199\.900/);
  assert.match(message, /Recogida en Gratitud Coffee/);
});

test('la recogida nombra el local y pide día y horario', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [], upsellSlug: null },
    context,
  );
  const message = buildQuoteMessage(quote, {
    fulfillment: 'pickup',
    grindLabel: 'En grano',
  });
  assert.doesNotMatch(message, /Recogida en Gratitud, Modelia/);
  assert.match(message, /Lugar: Cra\. 82 #23D-23, Modelia, Bogotá/);
  assert.match(message, /qué día y en qué horario puedo pasar por él/);
  assert.match(message, /al recoger el kit/);
});

test('el envío a domicilio no habla de recogida ni de horario', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [], upsellSlug: null },
    context,
  );
  const message = buildQuoteMessage(quote, {
    fulfillment: 'shipping',
    city: 'Bogotá',
    address: 'Cra. 1 # 2-3',
    grindLabel: 'Molido',
  });
  assert.doesNotMatch(message, /Recogida|horario|Lugar:/);
  assert.match(message, /Envío a domicilio/);
});

test('el mensaje incluye la molienda de cada bolsa adicional', () => {
  const quote = quoteKit(
    {
      quantity: 1,
      coffeeSlug: null,
      extras: [],
      upsellSlug: 'competencia-geisha',
      upsellGrind: 'espresso',
      upsellQuantity: 2,
    },
    context,
  );
  const message = buildQuoteMessage(quote, {
    fulfillment: 'pickup',
    grindLabel: 'En grano',
  });
  assert.match(message, /Molienda del kit: En grano/);
  assert.match(message, /Geisha 250 g \(Molido\) · 2/);
});

test('el upsell multiplica su precio por la cantidad elegida', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [], upsellSlug: 'competencia-geisha', upsellQuantity: 3 },
    context,
  );
  assert.equal(quote.totalCents, 19_990_000 + 17_500_000 * 3);
  const line = quote.lines.find(item => item.kind === 'upsell');
  assert.equal(line?.quantity, 3);
});

test('un upsell en cero no genera línea', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: null, extras: [], upsellSlug: 'competencia-geisha', upsellQuantity: 0 },
    context,
  );
  assert.equal(quote.lines.length, 1);
});

test('las cantidades adicionales respetan el máximo configurado', () => {
  const quote = quoteKit(
    {
      quantity: 1,
      coffeeSlug: null,
      extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 50, grind: 'grano' }],
      upsellSlug: 'competencia-geisha',
      upsellQuantity: 50,
    },
    { ...context, maxExtras: 3 },
  );
  assert.equal(quote.lines.find(line => line.kind === 'extra')?.quantity, 3);
  assert.equal(quote.lines.find(line => line.kind === 'upsell')?.quantity, 3);
});

test('la molienda de una bolsa adicional queda en su línea', () => {
  const quote = quoteKit(
    {
      quantity: 1,
      coffeeSlug: null,
      extras: [
        { slug: 'golden-blend', name: 'Golden', quantity: 1, grind: 'grano' },
        { slug: 'golden-blend', name: 'Golden', quantity: 2, grind: 'espresso' },
      ],
      upsellSlug: null,
    },
    context,
  );
  const extras = quote.lines.filter(line => line.kind === 'extra');
  assert.equal(extras.length, 2);
  assert.equal(extras[0].detail, 'Bolsa adicional · En grano');
  assert.equal(extras[1].detail, 'Bolsa adicional · Molido');
  assert.notEqual(extras[0].id, extras[1].id);
});

test('el mensaje presenta el kit cambiado como un solo ítem con su precio final', () => {
  const quote = quoteKit(
    { quantity: 1, coffeeSlug: 'golden-blend', extras: [], upsellSlug: null },
    context,
  );
  const message = buildQuoteMessage(quote, { fulfillment: 'pickup', grindLabel: 'En grano' });
  assert.match(message, /Kit Navidad con café Golden · 1 × \$\s214\.900/);
  assert.match(message, /antes \$\s199\.900, diferencia \+\$\s15\.000/);
  assert.doesNotMatch(message, /Cambio de café a Golden/);
});
