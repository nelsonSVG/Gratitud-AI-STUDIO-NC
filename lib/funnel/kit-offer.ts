/**
 * Precio y mensaje del funnel del Kit Navidad.
 *
 * Toda la aritmética vive aquí, en funciones puras, para que el servidor y el
 * navegador lleguen al mismo número. El navegador nunca inventa precios: los
 * recibe del catálogo y el endpoint de cotización confirma el total.
 *
 * Regla del negocio: cambiar el café incluido resta el valor de Ancestros
 * (45.000) y suma el café elegido. Las bolsas extra se cobran a precio de
 * catálogo, con su propia molienda, y el upsell es una oferta que también
 * lleva cantidad y molienda.
 */

export type GrindId = 'grano' | 'espresso';

/** Token del navegador para que el servidor no cree pedidos duplicados. */
export const CLIENT_TOKEN_PATTERN = /^[a-zA-Z0-9-]{8,64}$/;

export const GRIND_LABEL: Record<GrindId, string> = {
  grano: 'En grano',
  espresso: 'Molido',
};

export function isGrindId(value: unknown): value is GrindId {
  return value === 'grano' || value === 'espresso';
}

export function grindLabel(grind: GrindId | null | undefined): string | null {
  return grind ? GRIND_LABEL[grind] : null;
}

export type CatalogPrice = {
  slug: string;
  name: string;
  presentation: string;
  priceCents: number;
};

export type KitExtraLine = {
  slug: string;
  name: string;
  quantity: number;
  /** Molienda de esta bolsa. Si falta, se asume la molienda del kit. */
  grind?: GrindId;
};

export type KitSelection = {
  quantity: number;
  /** Café que reemplaza a Ancestros. null o 'ancestros-blend' deja el incluido. */
  coffeeSlug: string | null;
  extras: KitExtraLine[];
  /** Café de competencia aceptado como upsell. */
  upsellSlug: string | null;
  /** Bolsas de la oferta aceptada. Por defecto 1. */
  upsellQuantity?: number;
  /** Molienda de las bolsas de la oferta aceptada. */
  upsellGrind?: GrindId;
};

export type QuoteLine = {
  id: string;
  label: string;
  detail: string;
  quantity: number;
  unitCents: number;
  totalCents: number;
  kind: 'base' | 'swap' | 'extra' | 'upsell';
  /** Slug del café, para resolver imágenes y acciones en la interfaz. */
  slug?: string;
  /** Molienda de la línea, cuando aplica. */
  grind?: GrindId;
};

export type KitQuote = {
  lines: QuoteLine[];
  totalCents: number;
  currency: 'COP';
};

export type QuoteContext = {
  kitPriceCents: number;
  /** Valor interno del café incluido dentro del kit. */
  includedCoffeeCents: number;
  includedCoffeeSlug: string;
  prices: Map<string, CatalogPrice>;
  maxQuantity?: number;
  maxExtras?: number;
};

export function clampQuantity(value: number, max = 10): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.min(max, Math.round(value)));
}

export function clampExtraQuantity(value: number, max = 10): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(max, Math.round(value)));
}

function priceOf(context: QuoteContext, slug: string): CatalogPrice | undefined {
  return context.prices.get(slug);
}

function detailWithGrind(base: string, grind?: GrindId): string {
  const label = grindLabel(grind);
  return label ? `${base} · ${label}` : base;
}

export function quoteKit(selection: KitSelection, context: QuoteContext): KitQuote {
  const maxQuantity = context.maxQuantity ?? 10;
  const maxExtras = context.maxExtras ?? 10;
  const quantity = clampQuantity(selection.quantity, maxQuantity);
  const lines: QuoteLine[] = [];

  lines.push({
    id: 'kit',
    label: 'Kit Navidad',
    detail: 'Máquina de espresso portátil y café de 250 g',
    quantity,
    unitCents: context.kitPriceCents,
    totalCents: context.kitPriceCents * quantity,
    kind: 'base',
  });

  const swap =
    selection.coffeeSlug && selection.coffeeSlug !== context.includedCoffeeSlug
      ? priceOf(context, selection.coffeeSlug)
      : undefined;

  if (swap) {
    const includedName = priceOf(context, context.includedCoffeeSlug)?.name ?? 'el café incluido';
    const delta = (swap.priceCents - context.includedCoffeeCents) * quantity;
    lines.push({
      id: 'swap',
      label: `Cambio a ${swap.name}`,
      detail: `Reemplaza ${includedName} · solo se paga la diferencia`,
      quantity,
      unitCents: swap.priceCents - context.includedCoffeeCents,
      totalCents: delta,
      kind: 'swap',
      slug: swap.slug,
    });
  }

  for (const extra of selection.extras) {
    const priced = priceOf(context, extra.slug);
    const extraQuantity = clampExtraQuantity(extra.quantity, maxExtras);
    if (!priced || extraQuantity === 0) continue;
    const grind = isGrindId(extra.grind) ? extra.grind : undefined;
    lines.push({
      id: `extra-${extra.slug}-${grind ?? 'sin'}`,
      label: `${priced.name} ${priced.presentation}`,
      detail: detailWithGrind('Bolsa adicional', grind),
      quantity: extraQuantity,
      unitCents: priced.priceCents,
      totalCents: priced.priceCents * extraQuantity,
      kind: 'extra',
      slug: priced.slug,
      grind,
    });
  }

  if (selection.upsellSlug) {
    const upsell = priceOf(context, selection.upsellSlug);
    const upsellQuantity = clampExtraQuantity(selection.upsellQuantity ?? 1, maxExtras);
    if (upsell && upsellQuantity > 0) {
      const grind = isGrindId(selection.upsellGrind) ? selection.upsellGrind : undefined;
      lines.push({
        id: `upsell-${upsell.slug}`,
        label: `${upsell.name} ${upsell.presentation}`,
        detail: detailWithGrind('Sumado en la oferta', grind),
        quantity: upsellQuantity,
        unitCents: upsell.priceCents,
        totalCents: upsell.priceCents * upsellQuantity,
        kind: 'upsell',
        slug: upsell.slug,
        grind,
      });
    }
  }

  return {
    lines,
    totalCents: lines.reduce((sum, line) => sum + line.totalCents, 0),
    currency: 'COP',
  };
}

export function formatCopFromCents(cents: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export type QuoteDelivery = {
  fulfillment: 'shipping' | 'pickup';
  city?: string;
  address?: string;
  grindLabel: string;
  extraNote?: string;
  /** Código del pedido guardado, para que el equipo lo cruce con la base. */
  orderCode?: string;
};

/** Mensaje de WhatsApp construido desde la cotización, no desde el navegador. */
export function buildQuoteMessage(quote: KitQuote, delivery: QuoteDelivery): string {
  const pickup = delivery.fulfillment === 'pickup';
  const lines = [
    'Hola, quiero pedir el Kit Navidad. Entiendo que incluye la máquina de espresso portátil y el café de 250 g, y que la taza no está incluida.',
    '',
    `Molienda del kit: ${delivery.grindLabel}`,
    `Entrega: ${pickup ? 'Recogida en Gratitud Coffee' : 'Envío a domicilio'}`,
  ];

  if (delivery.orderCode) {
    lines.push(`Pedido: ${delivery.orderCode}`);
  }

  if (pickup) {
    lines.push('Lugar: Cra. 82 #23D-23, Modelia, Bogotá');
  } else {
    if (delivery.city?.trim()) lines.push(`Ciudad: ${delivery.city.trim()}`);
    if (delivery.address?.trim()) lines.push(`Dirección: ${delivery.address.trim()}`);
  }

  lines.push('', 'Detalle del pedido:');
  const kitLine = quote.lines.find(line => line.kind === 'base');
  const swapLine = quote.lines.find(line => line.kind === 'swap');

  for (const line of quote.lines) {
    if (line.kind === 'swap') continue;

    if (line.kind === 'base' && swapLine) {
      const coffeeName = swapLine.label.replace('Cambio a ', '');
      const kitTotal = line.totalCents + swapLine.totalCents;
      const sign = swapLine.totalCents >= 0 ? '+' : '-';
      lines.push(
        `- Kit Navidad con café ${coffeeName} · ${line.quantity} × ${formatCopFromCents(kitTotal)} (antes ${formatCopFromCents(line.totalCents)}, diferencia ${sign}${formatCopFromCents(Math.abs(swapLine.totalCents))})`,
      );
      continue;
    }

    const grind = grindLabel(line.grind);
    const suffix = grind ? ` (${grind})` : '';
    lines.push(
      `- ${line.label}${suffix} · ${line.quantity} × ${formatCopFromCents(line.unitCents)} = ${formatCopFromCents(line.totalCents)}`,
    );
  }

  lines.push('', `Total de productos: ${formatCopFromCents(quote.totalCents)}`);

  if (delivery.extraNote?.trim()) {
    lines.push(`Nota: ${delivery.extraNote.trim()}`);
  }

  lines.push(
    '',
    pickup
      ? '¿Me confirman qué día y en qué horario puedo pasar por él? Entiendo que el pago se acuerda al recoger el kit.'
      : 'Entiendo que el envío se paga contra entrega.',
  );

  return lines.join('\n');
}
