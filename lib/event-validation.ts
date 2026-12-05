export const EVENT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const EVENT_TIMEZONE = 'America/Bogota';
export const EVENT_STATUSES = ['por_confirmar', 'confirmado', 'proximamente', 'agotado', 'cancelado'] as const;
export type EventStatus = typeof EVENT_STATUSES[number];
export class EventValidationError extends Error {}
export type EventInput = {
  slug?: string; title?: string; brand?: 'gratitud' | 'almas'; subtitle?: string; description?: string;
  starts_at?: string | null; ends_at?: string | null; time_label?: string; organizer_label?: string;
  venue_label?: string; venue_status?: 'por_confirmar' | 'confirmado'; price_label?: string;
  capacity_label?: string; status?: EventStatus; media_id?: string | null;
  image_fit?: 'cover' | 'contain'; conditions_note?: string; cta_label?: string;
  whatsapp_context?: string; is_published?: boolean; show_gratitud?: boolean; show_almas?: boolean;
};
const textFields = ['title', 'subtitle', 'description', 'time_label', 'organizer_label',
  'venue_label', 'price_label', 'capacity_label', 'conditions_note', 'cta_label', 'whatsapp_context'] as const;
const keys = new Set<string>([...textFields, 'slug', 'brand', 'starts_at', 'ends_at', 'venue_status',
  'status', 'media_id', 'image_fit', 'is_published', 'show_gratitud', 'show_almas']);
function fail(message = 'Datos de evento no válidos.'): never { throw new EventValidationError(message); }

export function bogotaLocalToISO(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) fail('Fecha y hora no válidas.');
  const date = new Date(`${value}:00-05:00`);
  if (!Number.isFinite(date.getTime()) || isoToBogotaLocal(date.toISOString()) !== value) fail('Fecha y hora no válidas.');
  return date.toISOString();
}
export function isoToBogotaLocal(value: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) fail('Fecha no válida.');
  return new Date(date.getTime() - 5 * 3600000).toISOString().slice(0, 16);
}
function timestamp(value: unknown): string | null {
  if (value === null) return null;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    fail('Incluye la zona horaria en la fecha.');
  }
  // Reject date overflow rather than letting JavaScript silently move into the next month.
  const local = value.slice(0, 16);
  bogotaLocalToISO(local);
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || Number(value.slice(17, 19)) > 59) fail('Fecha no válida.');
  return date.toISOString();
}
export function validateEventState(input: EventInput) {
  if (!input.title?.trim() || !['gratitud', 'almas'].includes(input.brand ?? '')) fail('Título y organizador requeridos.');
  if (input.starts_at && input.ends_at && input.ends_at <= input.starts_at) fail('El fin debe ser posterior al inicio.');
  if (input.ends_at && !input.starts_at) fail('Define primero la fecha de inicio.');
  if (input.is_published && (!input.starts_at || (!input.show_gratitud && !input.show_almas))) {
    fail('Para publicar, define fecha y al menos un sitio.');
  }
}
export function parseEventInput(raw: unknown, update = false): EventInput {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail();
  const source = raw as Record<string, unknown>;
  for (const key of Object.keys(source)) if (!keys.has(key)) fail(`Campo no permitido: ${key}.`);
  if (update && 'slug' in source) fail('El slug no se puede cambiar.');
  const input: EventInput = {};
  for (const field of textFields) {
    if (field in source) {
      const value = source[field];
      if (typeof value !== 'string' || value.length > (['description', 'conditions_note'].includes(field) ? 10000 : 500)) fail();
      input[field] = value.trim();
    }
  }
  if ('title' in input && !input.title) fail('Escribe un título.');
  if (!update) {
    if (typeof source.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(source.slug) || source.slug.length > 120) fail('Slug no válido.');
    input.slug = source.slug;
  }
  if ('brand' in source) {
    if (source.brand !== 'gratitud' && source.brand !== 'almas') fail();
    input.brand = source.brand;
  }
  for (const field of ['starts_at', 'ends_at'] as const) if (field in source) input[field] = timestamp(source[field]);
  for (const field of ['is_published', 'show_gratitud', 'show_almas'] as const) {
    if (field in source) {
      if (typeof source[field] !== 'boolean') fail();
      input[field] = source[field];
    }
  }
  if ('status' in source) {
    if (!EVENT_STATUSES.includes(source.status as EventStatus)) fail();
    input.status = source.status as EventStatus;
  }
  if ('venue_status' in source) {
    if (source.venue_status !== 'por_confirmar' && source.venue_status !== 'confirmado') fail();
    input.venue_status = source.venue_status;
  }
  if ('image_fit' in source) {
    if (source.image_fit !== 'cover' && source.image_fit !== 'contain') fail();
    input.image_fit = source.image_fit;
  }
  if ('media_id' in source) {
    if (source.media_id !== null && (typeof source.media_id !== 'string' || !EVENT_ID.test(source.media_id))) fail('Imagen no válida.');
    input.media_id = source.media_id as string | null;
  }
  if (!update) {
    input.is_published ??= false;
    input.image_fit ??= 'contain';
    input.status ??= 'por_confirmar';
    input.venue_status ??= 'por_confirmar';
    input.show_gratitud ??= input.brand === 'gratitud';
    input.show_almas ??= input.brand === 'almas';
    validateEventState(input);
  }
  if (Object.keys(input).length === 0) fail('No hay cambios.');
  return input;
}
