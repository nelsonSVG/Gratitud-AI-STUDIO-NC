/**
 * Disponibilidad pública del catálogo.
 *
 * Tres estados visibles para el cliente:
 * - En el catálogo: publicado, sin aviso y con existencias.
 * - Próximamente: publicado con aviso. Se muestra, pero no se puede pedir.
 * - Agotado: publicado sin existencias y sin aviso. Se oculta.
 *
 * Además, lo apagado (`archived`) no aparece aunque tenga existencias. El stock
 * desconocido (`null`) no es cero: significa "falta confirmar" y sigue siendo
 * consultable.
 */

export type AvailabilityStatus = 'draft' | 'published' | 'archived';

export type AvailabilityVariant = {
  status: string;
  stock_units: number | null;
};

export type AvailabilityProduct = {
  status: AvailabilityStatus;
  comingSoon?: boolean;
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
  return product.comingSoon === true || hasAvailableVariant(product);
}

/** Se puede agregar a un pedido o iniciar una compra. */
export function isProductPurchasable(product: AvailabilityProduct): boolean {
  if (product.status !== 'published') return false;
  if (product.comingSoon === true) return false;
  return hasAvailableVariant(product);
}

/** Alias histórico: disponibilidad para vender. */
export function isProductAvailable(product: AvailabilityProduct): boolean {
  return isProductPurchasable(product);
}
