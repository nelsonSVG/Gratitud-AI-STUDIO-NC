/**
 * Experimento A/B del texto de la sugerencia de café adicional.
 *
 * La variante se guarda en una cookie de 90 días y viaja con el pedido en
 * metadata.abVariant. Así se puede comparar aceptación del upsell entre las dos
 * redacciones cuando haya tráfico suficiente. No cambia precios ni el flujo.
 */

export type UpsellCopyVariant = 'a' | 'b';

const COOKIE = 'gratitud_ab_upsell';

export function readUpsellVariant(): UpsellCopyVariant {
  if (typeof document === 'undefined') return 'a';

  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([ab])(?:;|$)`));
  if (match?.[1] === 'a' || match?.[1] === 'b') return match[1];

  const assigned: UpsellCopyVariant = Math.random() < 0.5 ? 'a' : 'b';
  document.cookie = `${COOKIE}=${assigned}; path=/; max-age=${60 * 60 * 24 * 90}; samesite=lax`;
  return assigned;
}

export function upsellTitle(variant: UpsellCopyVariant, name: string): string {
  const clean = name.replace(' · ', ' ');
  return variant === 'b' ? `Lleva ${clean} con tu kit` : `Súmale un ${clean} a tu kit`;
}

/**
 * Lectura de la variante como almacén externo.
 *
 * La cookie solo existe en el navegador. `useSyncExternalStore` permite leerla
 * después de hidratar sin provocar un desajuste de HTML: el servidor siempre
 * entrega la variante `a` y el navegador la corrige en cuanto monta.
 */
let cachedVariant: UpsellCopyVariant | null = null;

export function subscribeUpsellVariant(): () => void {
  return () => {};
}

export function getUpsellVariantSnapshot(): UpsellCopyVariant {
  if (!cachedVariant) cachedVariant = readUpsellVariant();
  return cachedVariant;
}

export function getUpsellVariantServerSnapshot(): UpsellCopyVariant {
  return 'a';
}
