import type { CatalogPrice, KitSelection } from '@/lib/funnel/kit-offer';
import type { Product } from '@/lib/products';

/**
 * Lectura defensiva de la selección que llega por HTTP.
 *
 * El navegador solo envía slugs y cantidades. Los precios nunca se aceptan del
 * cliente: el servidor los vuelve a leer del catálogo.
 */
export function readSelection(value: unknown): KitSelection | null {
  if (!value || typeof value !== 'object') return null;
  const input = value as Record<string, unknown>;
  const quantity = Number(input.quantity);
  if (!Number.isFinite(quantity)) return null;

  const coffeeSlug = typeof input.coffeeSlug === 'string' && input.coffeeSlug.trim()
    ? input.coffeeSlug.trim().slice(0, 120)
    : null;

  const extras = Array.isArray(input.extras)
    ? input.extras.slice(0, 12).flatMap(entry => {
      if (!entry || typeof entry !== 'object') return [];
      const item = entry as Record<string, unknown>;
      const slug = typeof item.slug === 'string' ? item.slug.trim().slice(0, 120) : '';
      const extraQuantity = Number(item.quantity);
      if (!slug || !Number.isFinite(extraQuantity)) return [];
      return [{ slug, name: slug, quantity: extraQuantity }];
    })
    : [];

  const upsellSlug = typeof input.upsellSlug === 'string' && input.upsellSlug.trim()
    ? input.upsellSlug.trim().slice(0, 120)
    : null;

  return { quantity, coffeeSlug, extras, upsellSlug };
}

export function pricesFromProducts(products: Product[]): Map<string, CatalogPrice> {
  const prices = new Map<string, CatalogPrice>();
  for (const product of products) {
    if (product.type !== 'coffee') continue;
    const variant = product.variants.find(item => item.status === 'published' && item.price_cents !== null);
    if (!variant || variant.price_cents === null) continue;
    prices.set(product.slug, {
      slug: product.slug,
      name: product.name,
      presentation: variant.name,
      priceCents: variant.price_cents,
    });
  }
  return prices;
}
