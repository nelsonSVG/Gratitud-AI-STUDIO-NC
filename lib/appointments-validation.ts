import { isCalendarDate, parseCalendarDate } from './appointments';

export class AppointmentValidationError extends Error {}
export class AppointmentNotFoundError extends Error {}
export class AppointmentConflictError extends Error {}

export const APPOINTMENT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const SERVICE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const BOOKING_HOSTS = new Set(['cal.com', 'www.cal.com', 'calendly.com', 'www.calendly.com']);

export type ServiceInput = {
  slug?: string;
  name?: string;
  description?: string;
  duration_min?: number;
  price_cents?: number | null;
  modality?: string;
  is_published?: boolean;
  sort_order?: number;
  external_booking_url?: string | null;
};

export type WindowInput = {
  weekday?: number;
  start_minute?: number;
  end_minute?: number;
  is_active?: boolean;
};

export type BlockInput = {
  starts_on: string;
  ends_on: string;
  note: string;
};

export type PublicRequestInput = {
  service: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  startsAt: string;
  consent: true;
};

const SERVICE_KEYS = new Set([
  'slug', 'name', 'description', 'duration_min', 'price_cents', 'modality',
  'is_published', 'sort_order', 'external_booking_url',
]);
const WINDOW_KEYS = new Set(['weekday', 'start_minute', 'end_minute', 'is_active']);
const BLOCK_KEYS = new Set(['starts_on', 'ends_on', 'note']);
const REQUEST_KEYS = new Set(['service', 'name', 'email', 'phone', 'notes', 'startsAt', 'consent']);

function fail(message = 'Datos no válidos.'): never {
  throw new AppointmentValidationError(message);
}

function object(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail('Objeto requerido.');
  return raw as Record<string, unknown>;
}

function rejectUnknown(source: Record<string, unknown>, allowed: Set<string>) {
  for (const key of Object.keys(source)) {
    if (!allowed.has(key)) fail(`Campo no permitido: ${key}.`);
  }
}

function text(raw: unknown, max: number, required = false): string {
  if (raw === undefined || raw === null) raw = '';
  if (typeof raw !== 'string' || raw.length > max || (required && !raw.trim())) {
    fail(required ? 'Escribe el texto requerido.' : 'Texto no válido.');
  }
  return raw.trim();
}

function integer(raw: unknown, min: number, max: number, message: string): number {
  if (typeof raw !== 'number' || !Number.isSafeInteger(raw) || raw < min || raw > max) fail(message);
  return raw;
}

export function parseBookingUrl(raw: unknown): string | null {
  if (raw === undefined || raw === null || raw === '') return null;
  if (typeof raw !== 'string' || raw.length > 500) fail('Enlace de reserva no válido.');
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    fail('Enlace de reserva no válido.');
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) {
    fail('El enlace debe usar HTTPS, sin credenciales ni puerto.');
  }
  if (!BOOKING_HOSTS.has(url.hostname.toLowerCase())) {
    fail('Solo se permiten enlaces de Cal.com o Calendly.');
  }
  return url.toString();
}

export function parseServiceInput(raw: unknown, update = false): ServiceInput {
  const source = object(raw);
  rejectUnknown(source, SERVICE_KEYS);
  const input: ServiceInput = {};

  if (update) {
    if ('slug' in source) fail('El enlace no se cambia.');
  } else {
    if (typeof source.slug !== 'string' || !SERVICE_SLUG.test(source.slug) || source.slug.length > 120) {
      fail('Enlace no válido. Usa minúsculas, números y guiones.');
    }
    input.slug = source.slug;
  }

  if ('name' in source || !update) input.name = text(source.name, 200, true);
  if ('description' in source || !update) input.description = text(source.description, 5000);
  if ('duration_min' in source || !update) {
    input.duration_min = integer(source.duration_min, 15, 480, 'La duración debe estar entre 15 y 480 minutos.');
  }
  if ('price_cents' in source) {
    input.price_cents = source.price_cents === null ? null : integer(source.price_cents, 0, 100_000_000, 'Precio no válido.');
  } else if (!update) {
    input.price_cents = null;
  }
  if ('modality' in source || !update) input.modality = text(source.modality, 120);
  if ('is_published' in source) {
    if (typeof source.is_published !== 'boolean') fail('Estado de publicación no válido.');
    input.is_published = source.is_published;
  } else if (!update) {
    input.is_published = false;
  }
  if ('sort_order' in source) {
    input.sort_order = integer(source.sort_order, -10_000, 10_000, 'Orden no válido.');
  } else if (!update) {
    input.sort_order = 0;
  }
  if ('external_booking_url' in source) {
    input.external_booking_url = parseBookingUrl(source.external_booking_url);
  } else if (!update) {
    input.external_booking_url = null;
  }

  if (update && Object.keys(input).length === 0) fail('No hay cambios.');
  return input;
}

export function validateWindowState(input: WindowInput) {
  const weekday = integer(input.weekday, 1, 7, 'Día de la semana no válido.');
  const start = integer(input.start_minute, 0, 1439, 'Hora de inicio no válida.');
  const end = integer(input.end_minute, 1, 1440, 'Hora de fin no válida.');
  if (end <= start) fail('La hora de fin debe ser posterior al inicio.');
  if (end - start < 15) fail('La ventana debe durar al menos 15 minutos.');
  return { weekday, start_minute: start, end_minute: end, is_active: input.is_active !== false };
}

export function parseWindowInput(raw: unknown, update = false): WindowInput {
  const source = object(raw);
  rejectUnknown(source, WINDOW_KEYS);
  const input: WindowInput = {};
  if ('weekday' in source) input.weekday = integer(source.weekday, 1, 7, 'Día de la semana no válido.');
  if ('start_minute' in source) input.start_minute = integer(source.start_minute, 0, 1439, 'Hora de inicio no válida.');
  if ('end_minute' in source) input.end_minute = integer(source.end_minute, 1, 1440, 'Hora de fin no válida.');
  if ('is_active' in source) {
    if (typeof source.is_active !== 'boolean') fail('Estado de la ventana no válido.');
    input.is_active = source.is_active;
  }
  if (!update) {
    if (!('weekday' in source) || !('start_minute' in source) || !('end_minute' in source)) {
      fail('Completa el día, el inicio y el fin.');
    }
    return validateWindowState(input);
  }
  if (!Object.keys(input).length) fail('No hay cambios.');
  if (input.weekday !== undefined && input.start_minute !== undefined && input.end_minute !== undefined) {
    validateWindowState(input);
  }
  return input;
}

export function parseBlockInput(raw: unknown): BlockInput {
  const source = object(raw);
  rejectUnknown(source, BLOCK_KEYS);
  if (!isCalendarDate(source.starts_on)) fail('Fecha de inicio no válida.');
  const starts = parseCalendarDate(source.starts_on);
  let endsOn = source.starts_on;
  if ('ends_on' in source && source.ends_on !== '' && source.ends_on !== null) {
    if (!isCalendarDate(source.ends_on)) fail('Fecha de fin no válida.');
    endsOn = source.ends_on;
  }
  if (!isCalendarDate(endsOn)) fail('Fecha de fin no válida.');
  const ends = parseCalendarDate(endsOn);
  const startUtc = Date.UTC(starts.year, starts.month - 1, starts.day);
  const endUtc = Date.UTC(ends.year, ends.month - 1, ends.day);
  if (endUtc < startUtc) fail('La fecha de fin no puede ser anterior al inicio.');
  if (endUtc - startUtc > 366 * 86400000) fail('El bloqueo no puede superar un año.');
  return {
    starts_on: source.starts_on,
    ends_on: endsOn,
    note: text(source.note, 500),
  };
}

export function parsePublicRequestInput(raw: unknown): PublicRequestInput {
  const source = object(raw);
  rejectUnknown(source, REQUEST_KEYS);
  const service = text(source.service, 120, true);
  if (!SERVICE_SLUG.test(service)) fail('Servicio no válido.');
  const name = text(source.name, 120, true);
  if (name.length < 2) fail('Escribe tu nombre.');
  const email = text(source.email, 254);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('Correo no válido.');
  const phone = text(source.phone, 25, true);
  const digits = phone.replace(/\D/g, '');
  if (!/^[0-9+()\-\s.]+$/.test(phone) || digits.length < 7) fail('Teléfono no válido.');
  const notes = text(source.notes, 1000);
  if (typeof source.startsAt !== 'string'
    || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(source.startsAt)) {
    fail('El horario debe enviarse en UTC desde la disponibilidad.');
  }
  const startsAt = new Date(source.startsAt);
  if (!Number.isFinite(startsAt.getTime()) || startsAt.toISOString() !== source.startsAt) {
    fail('Horario no válido.');
  }
  if (source.consent !== true) fail('Necesitamos tu consentimiento para registrar la solicitud.');
  return { service, name, email, phone, notes, startsAt: source.startsAt, consent: true };
}
