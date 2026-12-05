export const APPOINTMENT_TIMEZONE = 'America/Bogota';
export const APPOINTMENT_MIN_NOTICE_HOURS = 24;
export const APPOINTMENT_HORIZON_DAYS = 21;
export const APPOINTMENT_DEFAULT_SLOTS = 5;
export const APPOINTMENT_SLOT_STEP_MIN = 30;
export const APPOINTMENT_ORIENTATIVE_NOTE =
  'La disponibilidad es orientativa y se confirma por WhatsApp. Alma no crea ni confirma citas.';

export class AppointmentTimeError extends Error {}

export type SessionOffering = {
  id: string;
  slug: string;
  name: string;
  description: string;
  duration_min: number;
  price_cents: number | null;
  modality: string;
  is_published: boolean;
  sort_order: number;
  external_booking_url: string | null;
  created_at: string;
  updated_at: string;
};

export type PublicService = Pick<
  SessionOffering,
  'id' | 'slug' | 'name' | 'description' | 'duration_min' | 'price_cents' | 'modality' | 'external_booking_url'
>;

export type AvailabilityWindow = {
  id: string;
  weekday: number;
  start_minute: number;
  end_minute: number;
  is_active: boolean;
};

export type AvailabilityBlock = {
  id: string;
  starts_on: string;
  ends_on: string;
  note: string;
};

export type AppointmentRequestRecord = {
  id: string;
  service_id: string;
  service_slug: string;
  service_name: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  notes: string;
  starts_at: string;
  ends_at: string;
  status: 'requested' | 'cancelled';
  consent: boolean;
  created_at: string;
};

export type AvailabilityRequestInterval = {
  starts_at: string;
  ends_at: string;
  status: 'requested' | 'cancelled';
};

export type AppointmentSlot = {
  startsAt: string;
  endsAt: string;
  date: string;
  weekday: number;
  weekdayLabel: string;
  dateLabel: string;
  timeLabel: string;
  endTimeLabel: string;
  label: string;
  timezone: string;
};

export type AppointmentAvailability = {
  timezone: string;
  generatedAt: string;
  horizonDays: number;
  minimumNoticeHours: number;
  orientative: true;
  note: string;
  service: PublicService;
  slots: AppointmentSlot[];
};

type CalendarDate = { year: number; month: number; day: number };
type ZonedParts = CalendarDate & { hour: number; minute: number; second: number };

const WEEKDAYS = ['', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatter(timeZone: string): Intl.DateTimeFormat {
  let cached = formatters.get(timeZone);
  if (!cached) {
    cached = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    formatters.set(timeZone, cached);
  }
  return cached;
}

function partsAt(instant: Date, timeZone: string): ZonedParts {
  const parts = formatter(timeZone).formatToParts(instant);
  const value = (type: Intl.DateTimeFormatPartTypes) => Number(
    parts.find(part => part.type === type)?.value,
  );
  const result = {
    year: value('year'),
    month: value('month'),
    day: value('day'),
    hour: value('hour'),
    minute: value('minute'),
    second: value('second'),
  };
  if (Object.values(result).some(number => !Number.isFinite(number))) {
    throw new AppointmentTimeError('No se pudo interpretar la zona horaria.');
  }
  return result;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function isoDate(parts: CalendarDate): string {
  return `${String(parts.year).padStart(4, '0')}-${pad(parts.month)}-${pad(parts.day)}`;
}

export function parseCalendarDate(value: string): CalendarDate {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new AppointmentTimeError('Fecha no válida.');
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year
    || check.getUTCMonth() !== month - 1
    || check.getUTCDate() !== day
  ) {
    throw new AppointmentTimeError('Fecha no válida.');
  }
  return { year, month, day };
}

export function isCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  try {
    parseCalendarDate(value);
    return true;
  } catch {
    return false;
  }
}

export function addDays(date: string, days: number): string {
  const { year, month, day } = parseCalendarDate(date);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return isoDate({
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  });
}

export function weekdayIso(date: string): number {
  const { year, month, day } = parseCalendarDate(date);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return weekday === 0 ? 7 : weekday;
}

export function localDateString(instant: Date, timeZone = APPOINTMENT_TIMEZONE): string {
  return isoDate(partsAt(instant, timeZone));
}

/**
 * Minutes east of UTC for the instant in the requested zone. Intl carries the
 * tz database rules, so America/Bogota stays at -300 and zones with DST change
 * by themselves across the transition.
 */
export function zoneOffsetMinutes(instant: Date, timeZone = APPOINTMENT_TIMEZONE): number {
  const local = partsAt(instant, timeZone);
  const asUtc = Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute, local.second);
  const truncated = Math.floor(instant.getTime() / 1000) * 1000;
  return Math.round((asUtc - truncated) / 60000);
}

/**
 * Converts a wall-clock date and minute in the requested zone to a UTC Date.
 * Non-existent local times (DST gaps) throw; repeated local times resolve to
 * the earlier instant.
 */
export function zonedTimeToUtc(date: string, minutes: number, timeZone = APPOINTMENT_TIMEZONE): Date {
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 1439) {
    throw new AppointmentTimeError('Hora no válida.');
  }
  const { year, month, day } = parseCalendarDate(date);
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const target = Date.UTC(year, month - 1, day, hour, minute, 0);
  let instant = target;
  const seen = new Set<number>();
  for (let attempt = 0; attempt < 6; attempt += 1) {
    if (seen.has(instant)) break;
    seen.add(instant);
    const next = target - zoneOffsetMinutes(new Date(instant), timeZone) * 60000;
    if (next === instant) break;
    instant = next;
  }
  const result = new Date(instant);
  const parts = partsAt(result, timeZone);
  if (
    parts.year !== year
    || parts.month !== month
    || parts.day !== day
    || parts.hour !== hour
    || parts.minute !== minute
  ) {
    throw new AppointmentTimeError('La hora no existe en la zona horaria indicada.');
  }
  return result;
}

export function formatMinutes(minutes: number): string {
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 1440) {
    throw new AppointmentTimeError('Hora no válida.');
  }
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

export function formatDateLabel(date: string): string {
  const { year, month, day } = parseCalendarDate(date);
  return `${WEEKDAYS[weekdayIso(date)]}, ${day} de ${MONTHS[month - 1]} de ${year}`;
}

export function formatInstantLabel(instant: string, timeZone = APPOINTMENT_TIMEZONE): string {
  const date = new Date(instant);
  if (!Number.isFinite(date.getTime())) throw new AppointmentTimeError('Fecha no válida.');
  const local = partsAt(date, timeZone);
  return `${WEEKDAYS[weekdayIso(isoDate(local))]}, ${local.day} de ${MONTHS[local.month - 1]} de ${local.year} a las ${pad(local.hour)}:${pad(local.minute)}`;
}

export function toPublicService(service: SessionOffering): PublicService {
  return {
    id: service.id,
    slug: service.slug,
    name: service.name,
    description: service.description,
    duration_min: service.duration_min,
    price_cents: service.price_cents,
    modality: service.modality,
    external_booking_url: service.external_booking_url,
  };
}

export type BuildAvailabilityInput = {
  service: PublicService;
  windows: AvailabilityWindow[];
  blocks: AvailabilityBlock[];
  requests: AvailabilityRequestInterval[];
  now: Date;
  limit?: number;
  timeZone?: string;
  horizonDays?: number;
  minNoticeHours?: number;
};

function makeSlot(
  date: string,
  startMinute: number,
  duration: number,
  start: Date,
  end: Date,
  timeZone: string,
): AppointmentSlot {
  const weekday = weekdayIso(date);
  const dateLabel = formatDateLabel(date);
  const timeLabel = formatMinutes(startMinute);
  const endTimeLabel = formatMinutes(startMinute + duration);
  return {
    startsAt: start.toISOString(),
    endsAt: end.toISOString(),
    date,
    weekday,
    weekdayLabel: WEEKDAYS[weekday],
    dateLabel,
    timeLabel,
    endTimeLabel,
    label: `${dateLabel} · ${timeLabel} a ${endTimeLabel}`,
    timezone: timeZone,
  };
}

/**
 * Pure slot generator. Weekly windows are wall-clock times in the requested
 * zone, every candidate reserves the full service duration, blocked dates are
 * skipped, and requested appointments are treated as occupied time. No booking
 * is created or confirmed here.
 */
export function buildAvailability(input: BuildAvailabilityInput): AppointmentAvailability {
  const timeZone = input.timeZone ?? APPOINTMENT_TIMEZONE;
  const horizonDays = input.horizonDays ?? APPOINTMENT_HORIZON_DAYS;
  const minNoticeHours = input.minNoticeHours ?? APPOINTMENT_MIN_NOTICE_HOURS;
  const limit = Math.max(1, Math.min(50, input.limit ?? APPOINTMENT_DEFAULT_SLOTS));
  const duration = input.service.duration_min;
  if (!Number.isInteger(duration) || duration < 15 || duration > 480) {
    throw new AppointmentTimeError('Duración no válida.');
  }
  if (!Number.isInteger(horizonDays) || horizonDays < 1 || horizonDays > 90) {
    throw new AppointmentTimeError('Horizonte no válido.');
  }
  if (!Number.isInteger(minNoticeHours) || minNoticeHours < 0 || minNoticeHours > 720) {
    throw new AppointmentTimeError('Aviso mínimo no válido.');
  }

  const earliest = input.now.getTime() + minNoticeHours * 3600000;
  const occupied = input.requests
    .filter(request => request.status === 'requested')
    .map(request => ({ start: Date.parse(request.starts_at), end: Date.parse(request.ends_at) }))
    .filter(interval => Number.isFinite(interval.start) && Number.isFinite(interval.end) && interval.end > interval.start);
  const activeWindows = input.windows
    .filter(window => window.is_active && window.end_minute > window.start_minute)
    .sort((left, right) => left.start_minute - right.start_minute);
  const today = localDateString(input.now, timeZone);
  const step = Math.max(APPOINTMENT_SLOT_STEP_MIN, duration);
  const slots: AppointmentSlot[] = [];

  for (let dayIndex = 0; dayIndex < horizonDays && slots.length < limit; dayIndex += 1) {
    const date = addDays(today, dayIndex);
    if (input.blocks.some(block => date >= block.starts_on && date <= block.ends_on)) continue;
    const weekday = weekdayIso(date);
    const dayWindows = activeWindows.filter(window => window.weekday === weekday);
    if (dayWindows.length === 0) continue;

    const candidates: AppointmentSlot[] = [];
    for (const window of dayWindows) {
      for (let minute = window.start_minute; minute + duration <= window.end_minute; minute += step) {
        let start: Date;
        try {
          start = zonedTimeToUtc(date, minute, timeZone);
        } catch {
          // A DST gap can remove a wall-clock time in other zones.
          continue;
        }
        if (start.getTime() < earliest) continue;
        const end = new Date(start.getTime() + duration * 60000);
        if (occupied.some(interval => start.getTime() < interval.end && end.getTime() > interval.start)) {
          continue;
        }
        candidates.push(makeSlot(date, minute, duration, start, end, timeZone));
      }
    }

    candidates.sort((left, right) => Date.parse(left.startsAt) - Date.parse(right.startsAt));
    let previousEnd = 0;
    for (const candidate of candidates) {
      const start = Date.parse(candidate.startsAt);
      if (start < previousEnd) continue;
      slots.push(candidate);
      previousEnd = Date.parse(candidate.endsAt);
      if (slots.length >= limit) break;
    }
  }

  return {
    timezone: timeZone,
    generatedAt: input.now.toISOString(),
    horizonDays,
    minimumNoticeHours: minNoticeHours,
    orientative: true,
    note: APPOINTMENT_ORIENTATIVE_NOTE,
    service: input.service,
    slots,
  };
}
