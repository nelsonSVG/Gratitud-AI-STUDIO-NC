import type { BagFinish, CoffeeProduct, LabelTemplateStyle } from './types';
import type { Product } from './products';

/** Pure compatibility adapter, safe to import from client components. */
export function productToCoffee(product: Product): CoffeeProduct {
  const metadata = product.coffee_metadata;
  const string = (key: string) => typeof metadata[key] === 'string' ? metadata[key] as string : '';
  const variant = product.variants.find(v => v.status === 'published') ??
    product.variants.find(v => v.status !== 'archived');
  const bag = string('recommended_bag');
  const template = string('template_style');
  const stock = variant?.stock_units ?? null;
  const price = variant?.price_cents ?? null;
  const inventory = string('inventory_status');
  return {
    id: product.slug, commercialName: product.name, variety: string('variety'), process: string('process'),
    edition: string('edition') || undefined, presentation: variant?.name ?? string('presentation'),
    tastingNotes: string('tasting_notes'), region: string('region') || undefined, country: string('country') || undefined,
    recommendedBag: (['azul-petroleo', 'transparente', 'navidad-rojo'].includes(bag) ? bag : 'azul-petroleo') as BagFinish,
    templateStyle: (['editorial', 'blend', 'hidro-honey', 'competencia', 'christmas', 'decaf'].includes(template)
      ? template : 'editorial') as LabelTemplateStyle,
    stockUnits: stock,
    comingSoon: product.coming_soon === true,
    inventoryStatus: stock === 0 ? 'agotado' : inventory === 'disponible' ? 'disponible'
      : inventory === 'agotado' ? 'agotado' : inventory === 'edicion_limitada' ? 'edicion_limitada' : 'pendiente_registrar',
    priceLabel: price === null ? 'Precio por confirmar' : new Intl.NumberFormat('es-CO', {
      style: 'currency', currency: 'COP', maximumFractionDigits: price % 100 ? 2 : 0,
    }).format(price / 100),
    isDraft: product.status !== 'published',
  };
}
