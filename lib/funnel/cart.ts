import type {
  CatalogPrice,
  GrindId,
  KitQuote,
  KitSelection,
  QuoteLine,
} from './kit-offer';
import { clampExtraQuantity, clampQuantity, isGrindId } from './kit-offer';

/**
 * Modelo de carrito del funnel, independiente de React.
 *
 * `quoteKit` calcula precios; este módulo traduce la cotización a líneas
 * editables y aplica cambios sobre la selección. Todo es puro para poder
 * probarlo con `node:test` sin navegador.
 */

export type CartLineKind = QuoteLine['kind'];

export type CartLine = {
  key: string;
  kind: CartLineKind;
  slug: string | null;
  grind: GrindId | null;
  quantity: number;
  unitCents: number;
  totalCents: number;
  label: string;
  detail: string;
  /** El kit base nunca se elimina: el funnel existe para venderlo. */
  removable: boolean;
};

export type CartLimits = {
  maxQuantity: number;
  maxExtras: number;
};

export type CartContext = CartLimits & {
  prices: Map<string, CatalogPrice>;
  includedSlug: string;
};

export function buildCart(quote: KitQuote): CartLine[] {
  return quote.lines.map(line => ({
    key: line.id,
    kind: line.kind,
    slug: line.slug ?? null,
    grind: line.grind ?? null,
    quantity: line.quantity,
    unitCents: line.unitCents,
    totalCents: line.totalCents,
    label: line.label,
    detail: line.detail,
    removable: line.kind !== 'base',
  }));
}

function sameGrind(a: GrindId | null | undefined, b: GrindId | null | undefined): boolean {
  return (a ?? null) === (b ?? null);
}

export function setLineQuantity(
  selection: KitSelection,
  line: CartLine,
  next: number,
  limits: CartLimits,
): KitSelection {
  if (line.kind === 'base') {
    return { ...selection, quantity: clampQuantity(next, limits.maxQuantity) };
  }

  if (line.kind === 'swap') {
    // La diferencia se cotiza por kit; su cantidad sigue a la base.
    return selection;
  }

  if (line.kind === 'upsell') {
    const quantity = clampExtraQuantity(next, limits.maxExtras);
    if (quantity === 0) {
      return { ...selection, upsellSlug: null, upsellQuantity: 1 };
    }
    return { ...selection, upsellQuantity: quantity };
  }

  const extras = selection.extras.map(extra => {
    if (extra.slug !== line.slug || !sameGrind(extra.grind, line.grind)) return extra;
    return { ...extra, quantity: clampExtraQuantity(next, limits.maxExtras) };
  });
  return { ...selection, extras: extras.filter(extra => extra.quantity > 0) };
}

export function removeLine(selection: KitSelection, line: CartLine, includedSlug: string): KitSelection {
  if (line.kind === 'swap') {
    return { ...selection, coffeeSlug: includedSlug };
  }

  if (line.kind === 'upsell') {
    return { ...selection, upsellSlug: null, upsellQuantity: 1 };
  }

  if (line.kind === 'extra') {
    return {
      ...selection,
      extras: selection.extras.filter(
        extra => !(extra.slug === line.slug && sameGrind(extra.grind, line.grind)),
      ),
    };
  }

  return selection;
}

/**
 * Cambia la molienda de una bolsa. Si ya existe otra línea del mismo café con
 * la molienda destino, suma cantidades en una sola línea.
 */
export function changeLineGrind(
  selection: KitSelection,
  line: CartLine,
  grind: GrindId,
  limits: CartLimits,
): KitSelection {
  if (line.kind === 'upsell') {
    return { ...selection, upsellGrind: grind };
  }
  if (line.kind !== 'extra' || !line.slug || sameGrind(line.grind, grind)) {
    return selection;
  }

  const sourceIndex = selection.extras.findIndex(
    extra => extra.slug === line.slug && sameGrind(extra.grind, line.grind),
  );
  if (sourceIndex < 0) return selection;

  const entries = selection.extras.map(extra => ({ ...extra }));
  const source = entries[sourceIndex];
  const targetIndex = entries.findIndex(
    (extra, index) => index !== sourceIndex && extra.slug === line.slug && extra.grind === grind,
  );

  if (targetIndex >= 0) {
    const merged = clampExtraQuantity(entries[targetIndex].quantity + source.quantity, limits.maxExtras);
    entries[targetIndex] = { ...entries[targetIndex], quantity: merged };
    entries.splice(sourceIndex, 1);
  } else {
    entries[sourceIndex] = { ...source, grind };
  }

  return { ...selection, extras: entries.filter(extra => extra.quantity > 0) };
}

export function clearSelection(includedSlug: string): KitSelection {
  return {
    quantity: 1,
    coffeeSlug: includedSlug,
    extras: [],
    upsellSlug: null,
    upsellQuantity: 1,
    upsellGrind: undefined,
  };
}

export type NormalizeResult = {
  selection: KitSelection;
  /** Cafés que ya no están en el catálogo y se quitaron del borrador. */
  dropped: string[];
};

/**
 * Sanea una selección restaurada o recibida del navegador contra el catálogo
 * vigente: quita cafés inexistentes, mezcla duplicados y ajusta cantidades.
 */
export function normalizeSelection(
  selection: KitSelection,
  context: CartContext,
): NormalizeResult {
  const dropped = new Set<string>();

  const coffeeSlug = selection.coffeeSlug && context.prices.has(selection.coffeeSlug)
    ? selection.coffeeSlug
    : null;

  const merged = new Map<string, { slug: string; name: string; quantity: number; grind?: GrindId }>();
  for (const extra of selection.extras) {
    const price = context.prices.get(extra.slug);
    if (!price) {
      dropped.add(extra.slug);
      continue;
    }
    const grind = isGrindId(extra.grind) ? extra.grind : undefined;
    const key = `${extra.slug}::${grind ?? ''}`;
    const current = merged.get(key);
    const quantity = clampExtraQuantity(extra.quantity, context.maxExtras);
    if (quantity === 0) continue;
    merged.set(key, {
      slug: extra.slug,
      name: current?.name ?? price.name,
      quantity: clampExtraQuantity((current?.quantity ?? 0) + quantity, context.maxExtras),
      grind,
    });
  }

  const upsellKnown = selection.upsellSlug ? context.prices.has(selection.upsellSlug) : false;
  if (selection.upsellSlug && !upsellKnown) dropped.add(selection.upsellSlug);

  return {
    selection: {
      quantity: clampQuantity(selection.quantity, context.maxQuantity),
      coffeeSlug,
      extras: [...merged.values()],
      upsellSlug: upsellKnown ? selection.upsellSlug : null,
      upsellQuantity: clampExtraQuantity(selection.upsellQuantity ?? 1, context.maxExtras) || 1,
      upsellGrind: isGrindId(selection.upsellGrind) ? selection.upsellGrind : undefined,
    },
    dropped: [...dropped],
  };
}
