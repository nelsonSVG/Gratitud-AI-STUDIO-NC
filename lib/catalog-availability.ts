/**
 * Disponibilidad pública del catálogo.
 *
 * Un solo estado de producto decide qué ve el cliente:
 * - `available`: se vende si hay existencias. Si todas están en cero, se oculta.
 * - `coming_soon`: se muestra como "Disponible próximamente", sin pedidos.
 * - `sold_out`: se muestra como "Agotado", sin pedidos.
 *
 * Aparte del estado, `archived` significa apagado y nunca aparece.
 * El stock desconocido (`null`) no es cero: significa "falta confirmar".
 */

export type AvailabilityStatus = 'draft' | 'published' | 'archived';
export type ProductAvailability = 'available' | 'coming_soon' | 'sold_out';

export type AvailabilityVariant = {
  status: string;
  stock_units: number | null;
};

export type AvailabilityProduct = {
  status: AvailabilityStatus;
  availability?: ProductAvailability;
  variants: AvailabilityVariant[];
};

export function isVariantAvailable(variant: AvailabilityVariant): boolean {
  if (variant.status !== 'published') return false;
  return variant.stock_units !== 0;
}

export function hasAvailableVariant(product: AvailabilityProduct): boolean {
  return product.variants.some(isVariantAvailable);
}

/** Aparece en la tienda y en el catálogo. */
export function isProductListed(product: AvailabilityProduct): boolean {
  if (product.status !== 'published') return false;
  const availability = product.availability ?? 'available';
  if (availability !== 'available') return true;
  return hasAvailableVariant(product);
}

/** Se puede agregar a un pedido o iniciar una compra. */
export function isProductPurchasable(product: AvailabilityProduct): boolean {
  if (product.status !== 'published') return false;
  if ((product.availability ?? 'available') !== 'available') return false;
  return hasAvailableVariant(product);
}

/** Alias histórico: disponibilidad para vender. */
export function isProductAvailable(product: AvailabilityProduct): boolean {
  return isProductPurchasable(product);
}
