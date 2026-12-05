import type { Product } from './products';
import { buildWhatsAppUrl } from './links';

/** Deterministic read-only tool. Private metadata and supplier fields never enter prompts. */
export function productLookup(products: Product[], query: string) {
  const term = query.toLocaleLowerCase('es').trim();
  return products.filter(p => p.status === 'published' &&
    (!term || `${p.name} ${p.description}`.toLocaleLowerCase('es').includes(term)))
    .slice(0, 60).map(p => ({
      id: p.id, name: p.name, description: p.description.slice(0, 1500), type: p.type,
      url: `/tienda/${p.slug}`, variants: p.variants.filter(v => v.status === 'published').map(v => ({
        id: v.id, name: v.name, price_cents: v.price_cents, stock_units: v.stock_units,
        stockMeaning: v.stock_units === null ? 'Sin dato confirmado' : 'Dato del catálogo, no reserva',
      })),
    }));
}
/** Creates an ephemeral draft only. No customer identity, DB writes, payment or reservation. */
export function draftOrder(products: Product[], raw: unknown) {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) throw new Error('invalid_order');
  const seen = new Set<string>();
  const items = raw.map(value => {
    if (!value || typeof value !== 'object' || typeof value.variantId !== 'string' ||
      !Number.isInteger(value.quantity) || value.quantity < 1 || value.quantity > 99 || seen.has(value.variantId)) throw new Error('invalid_order');
    seen.add(value.variantId);
    const product = products.find(p => p.status === 'published' && p.variants.some(v => v.id === value.variantId && v.status === 'published'));
    const variant = product?.variants.find(v => v.id === value.variantId);
    if (!product || !variant || variant.price_cents === null || variant.stock_units === null ||
      variant.stock_units < value.quantity) throw new Error('order_requires_confirmation');
    return { productId: product.id, variantId: variant.id, name: product.name, variant: variant.name,
      quantity: value.quantity as number, unit_price_cents: variant.price_cents };
  });
  const total = items.reduce((sum, item) => sum + item.quantity * item.unit_price_cents, 0);
  if (!Number.isSafeInteger(total) || total > 2147483647) throw new Error('invalid_order');
  const cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  const message = `Hola, quiero confirmar este borrador de pedido:\n${items.map(i =>
    `${i.quantity} x ${i.name} (${i.variant})`).join('\n')}\nSubtotal: ${cop.format(total / 100)}.\nSin envío incluido. Por favor confirma existencias y total final.`;
  return { status: 'draft', reserved: false, items, total_cents: total, currency: 'COP',
    whatsappUrl: buildWhatsAppUrl(message) };
}
