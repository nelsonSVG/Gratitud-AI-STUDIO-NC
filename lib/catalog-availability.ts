/**
 * Disponibilidad pública del catálogo.
 *
 * Regla del negocio: lo agotado no aparece en la tienda, y lo apagado no
 * aparece aunque tenga existencias. El stock desconocido (`null`) no es cero:
 * significa "falta confirmar" y sigue siendo consultable.
 *
 * El producto se apaga con `status: 'archived'` para conservar su historial.
 */

export type AvailabilityStatus = 'draft' | 'published' | 'archived';

export type AvailabilityVariant = {
  status: string;
  stock_units: number | null;
};

export type AvailabilityProduct = {
  status: AvailabilityStatus;
  variants: AvailabilityVariant[];
};

export function isVariantAvailable(variant: AvailabilityVariant): boolean {
  if (variant.status !== 'published') return false;
  return variant.stock_units !== 0;
}

export function isProductAvailable(product: AvailabilityProduct): boolean {
  if (product.status !== 'published') return false;
  return product.variants.some(isVariantAvailable);
}
