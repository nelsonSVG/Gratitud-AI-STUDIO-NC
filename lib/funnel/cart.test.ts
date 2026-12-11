import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildCart,
  changeLineGrind,
  clearSelection,
  normalizeSelection,
  removeLine,
  setLineQuantity,
  type CartContext,
  type CartLimits,
} from './cart';
import { quoteKit, type CatalogPrice, type KitSelection, type QuoteContext } from './kit-offer';

const price = (slug: string, name: string, priceCents: number): CatalogPrice => ({
  slug,
  name,
  presentation: '250 g',
  priceCents,
});

const prices = new Map<string, CatalogPrice>([
  ['ancestros-blend', price('ancestros-blend', 'Ancestros', 4_500_000)],
  ['golden-blend', price('golden-blend', 'Golden', 6_000_000)],
  ['samsara-ombligon', price('samsara-ombligon', 'Samsara', 7_500_000)],
  ['competencia-geisha', price('competencia-geisha', 'Geisha', 17_500_000)],
]);

const limits: CartLimits = { maxQuantity: 5, maxExtras: 3 };

const quoteContext: QuoteContext = {
  kitPriceCents: 19_990_000,
  includedCoffeeCents: 4_500_000,
  includedCoffeeSlug: 'ancestros-blend',
  prices,
  maxQuantity: limits.maxQuantity,
  maxExtras: limits.maxExtras,
};

const cartContext: CartContext = {
  ...limits,
  prices,
  includedSlug: 'ancestros-blend',
};

const base: KitSelection = {
  quantity: 1,
  coffeeSlug: 'ancestros-blend',
  extras: [],
  upsellSlug: null,
};

function cart(selection: KitSelection) {
  return buildCart(quoteKit(selection, quoteContext));
}

test('el carrito expone clave, molienda y si la línea se puede quitar', () => {
  const lines = cart({
    ...base,
    extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 2, grind: 'espresso' }],
    upsellSlug: 'competencia-geisha',
    upsellQuantity: 1,
    upsellGrind: 'grano',
  });

  assert.deepEqual(lines.map(line => line.kind), ['base', 'extra', 'upsell']);
  assert.equal(lines[0].removable, false);
  assert.equal(lines[1].removable, true);
  assert.equal(lines[1].slug, 'golden-blend');
  assert.equal(lines[1].grind, 'espresso');
  assert.equal(lines[1].quantity, 2);
  assert.equal(lines[2].grind, 'grano');
  assert.notEqual(lines[1].key, lines[2].key);
});

test('el kit nunca baja de uno', () => {
  const next = setLineQuantity(base, cart(base)[0], 0, limits);
  assert.equal(next.quantity, 1);
});

test('el kit respeta el máximo configurado', () => {
  const next = setLineQuantity(base, cart(base)[0], 12, limits);
  assert.equal(next.quantity, 5);
});

test('bajar una bolsa extra a cero la quita del pedido', () => {
  const selection: KitSelection = {
    ...base,
    extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 1, grind: 'grano' }],
  };
  const line = cart(selection).find(item => item.kind === 'extra');
  assert.ok(line);
  const next = setLineQuantity(selection, line, 0, limits);
  assert.equal(next.extras.length, 0);
});

test('la cantidad del upsell se edita y se puede quitar', () => {
  const selection: KitSelection = {
    ...base,
    upsellSlug: 'competencia-geisha',
    upsellQuantity: 1,
    upsellGrind: 'espresso',
  };
  const line = cart(selection).find(item => item.kind === 'upsell');
  assert.ok(line);

  const raised = setLineQuantity(selection, line, 3, limits);
  assert.equal(raised.upsellQuantity, 3);
  assert.equal(quoteKit(raised, quoteContext).lines.find(item => item.kind === 'upsell')?.quantity, 3);

  const removed = setLineQuantity(selection, line, 0, limits);
  assert.equal(removed.upsellSlug, null);
  assert.equal(removed.upsellGrind, 'espresso');
});

test('quitar el cambio de café devuelve el kit a Ancestros', () => {
  const selection: KitSelection = { ...base, coffeeSlug: 'samsara-ombligon' };
  const swap = cart(selection).find(item => item.kind === 'swap');
  assert.ok(swap);
  const next = removeLine(selection, swap, 'ancestros-blend');
  assert.equal(next.coffeeSlug, 'ancestros-blend');
  assert.equal(quoteKit(next, quoteContext).lines.length, 1);
});

test('cambiar la molienda de una bolsa la actualiza', () => {
  const selection: KitSelection = {
    ...base,
    extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 2, grind: 'grano' }],
  };
  const line = cart(selection).find(item => item.kind === 'extra');
  assert.ok(line);
  const next = changeLineGrind(selection, line, 'espresso', limits);
  assert.equal(next.extras.length, 1);
  assert.equal(next.extras[0].grind, 'espresso');
  assert.equal(next.extras[0].quantity, 2);
});

test('cambiar a una molienda que ya existe suma las cantidades sin pasar el máximo', () => {
  const selection: KitSelection = {
    ...base,
    extras: [
      { slug: 'golden-blend', name: 'Golden', quantity: 2, grind: 'grano' },
      { slug: 'golden-blend', name: 'Golden', quantity: 2, grind: 'espresso' },
    ],
  };
  const line = cart(selection).find(item => item.kind === 'extra' && item.grind === 'grano');
  assert.ok(line);
  const next = changeLineGrind(selection, line, 'espresso', limits);
  assert.equal(next.extras.length, 1);
  assert.equal(next.extras[0].grind, 'espresso');
  assert.equal(next.extras[0].quantity, 3);
});

test('normalizar quita cafés que ya no están en el catálogo y lo reporta', () => {
  const result = normalizeSelection(
    {
      ...base,
      extras: [{ slug: 'desaparecido', name: 'Desaparecido', quantity: 2, grind: 'grano' }],
      upsellSlug: 'tampoco-existe',
    },
    cartContext,
  );
  assert.equal(result.selection.extras.length, 0);
  assert.equal(result.selection.upsellSlug, null);
  assert.deepEqual(result.dropped.sort(), ['desaparecido', 'tampoco-existe']);
});

test('normalizar mezcla líneas duplicadas del mismo café y molienda', () => {
  const result = normalizeSelection(
    {
      ...base,
      extras: [
        { slug: 'golden-blend', name: 'Golden', quantity: 1, grind: 'grano' },
        { slug: 'golden-blend', name: 'Golden', quantity: 2, grind: 'grano' },
      ],
    },
    cartContext,
  );
  assert.equal(result.selection.extras.length, 1);
  assert.equal(result.selection.extras[0].quantity, 3);
});

test('normalizar corrige cantidades y un café de kit inexistente', () => {
  const result = normalizeSelection(
    {
      quantity: 99,
      coffeeSlug: 'fantasma',
      extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 9, grind: 'grano' }],
      upsellSlug: 'competencia-geisha',
      upsellQuantity: 9,
    },
    cartContext,
  );
  assert.equal(result.selection.quantity, 5);
  assert.equal(result.selection.coffeeSlug, null);
  assert.equal(result.selection.extras[0].quantity, 3);
  assert.equal(result.selection.upsellQuantity, 3);
});

test('empezar de nuevo deja solo el kit con el café incluido', () => {
  const reset = clearSelection('ancestros-blend');
  assert.deepEqual(reset, {
    quantity: 1,
    coffeeSlug: 'ancestros-blend',
    extras: [],
    upsellSlug: null,
    upsellQuantity: 1,
    upsellGrind: undefined,
  });
});
