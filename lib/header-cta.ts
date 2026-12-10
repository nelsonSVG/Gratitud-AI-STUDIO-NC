/**
 * Ajuste del botón del encabezado: tipos, valores por defecto y validación.
 *
 * Este archivo es seguro para el navegador. No importa la base de datos.
 * La lectura y escritura viven en `lib/site-settings.ts`, solo en servidor.
 */

export type HeaderCta = {
  label: string;
  href: string;
  enabled: boolean;
};

/** Oferta destacada actual. Cambiarla aquí no basta: el panel manda. */
export const DEFAULT_HEADER_CTA: HeaderCta = {
  label: 'Kit Navidad',
  href: '/regalos/kit-navidad',
  enabled: true,
};

/** Destinos sugeridos en el panel. No limita lo que se puede escribir. */
export const HEADER_CTA_PRESETS = [
  { label: 'Kit Navidad', href: '/regalos/kit-navidad' },
  { label: 'Meditation Kit', href: '/meditation-kit' },
  { label: 'Cafés', href: '/cafes' },
  { label: 'Catas', href: '/catas' },
  { label: 'Tienda', href: '/tienda' },
  { label: 'Agenda', href: '/agenda' },
] as const;

export const MAX_HEADER_CTA_LABEL = 28;
const MAX_HREF = 160;
const INTERNAL_PATH = /^\/[A-Za-z0-9\-_/]*$/;

export class HeaderCtaValidationError extends Error {}

function cleanLabel(value: unknown): string {
  if (typeof value !== 'string') throw new HeaderCtaValidationError('El texto del botón es obligatorio.');
  const label = value.trim().replace(/\s+/g, ' ');
  if (label.length < 2) throw new HeaderCtaValidationError('El texto del botón necesita al menos 2 caracteres.');
  if (label.length > MAX_HEADER_CTA_LABEL) {
    throw new HeaderCtaValidationError(`El texto del botón no puede pasar de ${MAX_HEADER_CTA_LABEL} caracteres.`);
  }
  if (/[\u2013\u2014]/.test(label)) throw new HeaderCtaValidationError('Sin guiones largos ni medios en el texto del botón.');
  if (/[\u0000-\u001f]/.test(label)) throw new HeaderCtaValidationError('El texto del botón tiene caracteres inválidos.');
  return label;
}

function cleanHref(value: unknown): string {
  if (typeof value !== 'string') throw new HeaderCtaValidationError('El destino es obligatorio.');
  const href = value.trim();
  if (!href) throw new HeaderCtaValidationError('El destino es obligatorio.');
  if (href.length > MAX_HREF) throw new HeaderCtaValidationError('El destino es demasiado largo.');
  if (!INTERNAL_PATH.test(href)) {
    throw new HeaderCtaValidationError('Usa una ruta interna que empiece con /, por ejemplo /regalos/kit-navidad.');
  }
  return href;
}

export function sanitizeHeaderCta(input: unknown): HeaderCta {
  if (!input || typeof input !== 'object') throw new HeaderCtaValidationError('Datos inválidos.');
  const candidate = input as Record<string, unknown>;
  return {
    label: cleanLabel(candidate.label),
    href: cleanHref(candidate.href),
    enabled: candidate.enabled === undefined ? true : Boolean(candidate.enabled),
  };
}

export function readHeaderCtaSafely(value: unknown): HeaderCta {
  try {
    return sanitizeHeaderCta(value);
  } catch {
    return DEFAULT_HEADER_CTA;
  }
}
