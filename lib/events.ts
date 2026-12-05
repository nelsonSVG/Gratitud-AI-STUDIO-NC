import type { Pool, PoolClient, QueryResultRow } from 'pg';
import { database } from './db';
import type { BrandId, SharedEvent } from './types';
import {
  EVENT_ID, EVENT_TIMEZONE, EventValidationError, parseEventInput, validateEventState,
  type EventInput, type EventStatus,
} from './event-validation';

export type EventRecord = Required<Omit<EventInput, 'slug'>> & {
  id: string; slug: string; image_url: string | null; image_alt: string;
};
export class EventNotFoundError extends Error {}
export class EventConflictError extends Error {}
type Queryable = Pick<Pool, 'query'> | Pick<PoolClient, 'query'>;
const select = `select e.id, e.slug, e.brand, e.title, e.subtitle, e.description,
  e.starts_at, e.ends_at, e.time_label, e.organizer_label, e.venue_label, e.venue_status,
  e.price_label, e.capacity_label, e.status, e.image_id as media_id,
  coalesce(m.url, e.image_url) as image_url, coalesce(m.alt, '') as image_alt,
  e.image_fit, e.conditions_note, e.cta_label, e.whatsapp_context,
  e.is_published, e.show_gratitud, e.show_almas
  from shared.events e left join shared.media_assets m on m.id = e.image_id`;
const stringFields = ['title', 'subtitle', 'description', 'time_label', 'organizer_label', 'venue_label',
  'price_label', 'capacity_label', 'conditions_note', 'cta_label', 'whatsapp_context'] as const;
function project(row: QueryResultRow): EventRecord {
  const texts = Object.fromEntries(stringFields.map(key => [key, row[key] ?? '']));
  const iso = (value: Date | string | null) => value ? new Date(value).toISOString() : null;
  return {
    ...texts, id: row.id, slug: row.slug, brand: row.brand,
    starts_at: iso(row.starts_at), ends_at: iso(row.ends_at), venue_status: row.venue_status,
    status: row.status, media_id: row.media_id ?? null, image_url: row.image_url ?? null,
    image_alt: row.image_alt ?? '', image_fit: row.image_fit, is_published: row.is_published,
    show_gratitud: row.show_gratitud, show_almas: row.show_almas,
  } as EventRecord;
}
function assertId(id: string) { if (!EVENT_ID.test(id)) throw new EventValidationError('Identificador no válido.'); }
export function createEventsRepository(pool: Pool) {
  async function get(id: string, connection: Queryable = pool, lock = false): Promise<EventRecord> {
    assertId(id);
    const { rows } = await connection.query(`${select} where e.id = $1${lock ? ' for update of e' : ''}`, [id]);
    if (!rows[0]) throw new EventNotFoundError();
    return project(rows[0]);
  }
  async function write(raw: unknown, actor: string, id?: string): Promise<EventRecord> {
    if (id) assertId(id);
    const input = parseEventInput(raw, Boolean(id));
    if (!actor.trim()) throw new EventValidationError('Actor requerido.');
    const client = await pool.connect();
    try {
      await client.query('begin');
      if (id) validateEventState({ ...await get(id, client, true), ...input });
      if (input.media_id) {
        const media = await client.query(
          `select id from shared.media_assets where id = $1 and kind = 'image'
           and mime_type in ('image/jpeg','image/png','image/webp','image/avif') for key share`, [input.media_id],
        );
        if (!media.rows[0]) throw new EventValidationError('La imagen no existe o no es compatible.');
      }
      const entries = Object.entries(input);
      const columns = entries.map(([key]) => key === 'media_id' ? 'image_id' : key);
      const values = entries.map(([, value]) => value);
      let eventId = id;
      if (!eventId) {
        const result = await client.query(
          `insert into shared.events (${columns.join(', ')}) values (${values.map((_, i) => `$${i + 1}`).join(', ')}) returning id`, values,
        );
        eventId = result.rows[0].id;
      } else {
        // Once the flyer is changed or removed, do not revive the legacy URL fallback.
        const clearLegacy = 'media_id' in input ? ', image_url = null' : '';
        await client.query(
          `update shared.events set ${columns.map((column, i) => `${column} = $${i + 2}`).join(', ')}${clearLegacy} where id = $1`,
          [eventId, ...values],
        );
      }
      await client.query(
        `insert into shared.audit_log (actor, action, entity, entity_id, diff) values ($1,$2,'event',$3,$4::jsonb)`,
        [actor, id ? 'event.update' : 'event.create', eventId, JSON.stringify({ changes: input })],
      );
      const result = await get(eventId!, client);
      await client.query('commit');
      return result;
    } catch (error) {
      await client.query('rollback');
      if ((error as { code?: string }).code === '23505') throw new EventConflictError();
      throw error;
    } finally { client.release(); }
  }
  return {
    get,
    async list(): Promise<EventRecord[]> {
      const { rows } = await pool.query(`${select} order by e.starts_at nulls last, e.slug limit 500`);
      return rows.map(project);
    },
    async listPublished(brand: BrandId): Promise<EventRecord[]> {
      if (brand !== 'gratitud' && brand !== 'almas') throw new EventValidationError('Sitio no válido.');
      const channel = brand === 'gratitud' ? 'show_gratitud' : 'show_almas';
      const { rows } = await pool.query(
        `${select} where e.is_published = true and e.${channel} = true order by e.starts_at nulls last, e.slug limit 500`,
      );
      return rows.map(project);
    },
    create: (input: unknown, actor: string) => write(input, actor),
    update: (id: string, input: unknown, actor: string) => write(input, actor, id),
  };
}
export function eventsRepository() { return createEventsRepository(database()); }

export type PublishedSharedEvent = SharedEvent & { slug: string; eventStatus: EventStatus; imageAlt: string };
export function eventToSharedEvent(event: EventRecord): PublishedSharedEvent {
  const date = event.starts_at ? new Date(event.starts_at) : null;
  const format = (options: Intl.DateTimeFormatOptions) => date
    ? new Intl.DateTimeFormat('es-CO', { timeZone: EVENT_TIMEZONE, ...options }).format(date) : undefined;
  const statusLabels: Record<EventStatus, string> = {
    por_confirmar: 'Por confirmar', confirmado: 'Confirmado', proximamente: 'Próximamente',
    agotado: 'Agotado', cancelado: 'Cancelado',
  };
  return {
    id: event.slug, slug: event.slug, title: event.title, subtitle: event.subtitle,
    organizerBrand: event.brand, organizerLabel: event.organizer_label,
    venueLabel: event.venue_label, venueStatus: event.venue_status,
    dateTimeLabel: format({ dateStyle: 'full', timeStyle: 'short' }) ?? 'Fecha por confirmar',
    dateShortDay: format({ day: '2-digit' }), dateShortMonth: format({ month: 'short' }),
    imagePath: event.image_url ?? undefined, imageFit: event.image_fit, imageAlt: event.image_alt,
    yearStatus: format({ year: 'numeric' }) ?? 'Año por confirmar',
    priceLabel: event.price_label, capacityLabel: event.capacity_label,
    conditionsNote: [event.conditions_note, statusLabels[event.status]].filter(Boolean).join(' · '),
    // The legacy component contract has only two statuses. Preserve the full value separately.
    status: event.status === 'por_confirmar' ? 'por_confirmar' : 'proximamente',
    eventStatus: event.status, ctaLabel: event.cta_label, whatsappContext: event.whatsapp_context,
    description: event.description,
  };
}
export async function listPublishedEvents(brand: BrandId): Promise<PublishedSharedEvent[]> {
  return (await eventsRepository().listPublished(brand)).map(eventToSharedEvent);
}
