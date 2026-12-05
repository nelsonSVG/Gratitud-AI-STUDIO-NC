import type { Pool, PoolClient, QueryResultRow } from 'pg';
import { database } from './db';
import {
  APPOINTMENT_HORIZON_DAYS,
  APPOINTMENT_TIMEZONE,
  addDays,
  buildAvailability,
  localDateString,
  toPublicService,
  type AppointmentRequestRecord,
  type AvailabilityBlock,
  type AvailabilityRequestInterval,
  type AvailabilityWindow,
  type SessionOffering,
} from './appointments';
import {
  APPOINTMENT_ID,
  AppointmentConflictError,
  AppointmentNotFoundError,
  AppointmentValidationError,
  SERVICE_SLUG,
  parseBlockInput,
  parsePublicRequestInput,
  parseServiceInput,
  parseWindowInput,
  validateWindowState,
  type PublicRequestInput,
} from './appointments-validation';

export type AppointmentsSnapshot = {
  services: SessionOffering[];
  windows: AvailabilityWindow[];
  blocks: AvailabilityBlock[];
  requests: AppointmentRequestRecord[];
};

type Queryable = Pick<Pool, 'query'> | Pick<PoolClient, 'query'>;

const serviceColumns = `id, slug, name, description, duration_min, price_cents, modality,
  is_published, sort_order, external_booking_url, created_at, updated_at`;
const windowColumns = `id, weekday, start_minute, end_minute, is_active`;
const blockColumns = `id, to_char(starts_on, 'YYYY-MM-DD') as starts_on,
  to_char(ends_on, 'YYYY-MM-DD') as ends_on, note`;
const requestColumns = `r.id, r.service_id, s.slug as service_slug, s.name as service_name,
  r.customer_name, r.customer_email, r.customer_phone, r.notes,
  r.starts_at, r.ends_at, r.status, r.consent, r.created_at`;

function iso(value: Date | string | null | undefined): string {
  return value ? new Date(value).toISOString() : '';
}

function projectService(row: QueryResultRow): SessionOffering {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description ?? '',
    duration_min: row.duration_min,
    price_cents: row.price_cents ?? null,
    modality: row.modality ?? '',
    is_published: row.is_published,
    sort_order: row.sort_order,
    external_booking_url: row.external_booking_url ?? null,
    created_at: iso(row.created_at),
    updated_at: iso(row.updated_at),
  };
}

function projectWindow(row: QueryResultRow): AvailabilityWindow {
  return {
    id: row.id,
    weekday: Number(row.weekday),
    start_minute: Number(row.start_minute),
    end_minute: Number(row.end_minute),
    is_active: row.is_active,
  };
}

function projectBlock(row: QueryResultRow): AvailabilityBlock {
  return {
    id: row.id,
    starts_on: row.starts_on,
    ends_on: row.ends_on,
    note: row.note ?? '',
  };
}

function projectRequest(row: QueryResultRow): AppointmentRequestRecord {
  return {
    id: row.id,
    service_id: row.service_id,
    service_slug: row.service_slug,
    service_name: row.service_name,
    customer_name: row.customer_name,
    customer_email: row.customer_email ?? '',
    customer_phone: row.customer_phone,
    notes: row.notes ?? '',
    starts_at: iso(row.starts_at),
    ends_at: iso(row.ends_at),
    status: row.status,
    consent: row.consent,
    created_at: iso(row.created_at),
  };
}

function assertId(id: string) {
  if (!APPOINTMENT_ID.test(id)) throw new AppointmentValidationError('Identificador no válido.');
}

function actorName(actor: string): string {
  if (!actor.trim()) throw new AppointmentValidationError('Actor requerido.');
  return actor.trim();
}

export function createAppointmentsRepository(pool: Pool) {
  async function readService(connection: Queryable, id: string): Promise<SessionOffering> {
    const { rows } = await connection.query(
      `select ${serviceColumns} from shared.session_offerings where id = $1`,
      [id],
    );
    if (!rows[0]) throw new AppointmentNotFoundError();
    return projectService(rows[0]);
  }

  async function readWindow(connection: Queryable, id: string): Promise<AvailabilityWindow> {
    const { rows } = await connection.query(
      `select ${windowColumns} from shared.availability_windows where id = $1`,
      [id],
    );
    if (!rows[0]) throw new AppointmentNotFoundError();
    return projectWindow(rows[0]);
  }

  async function readBlock(connection: Queryable, id: string): Promise<AvailabilityBlock> {
    const { rows } = await connection.query(
      `select ${blockColumns} from shared.availability_blocks where id = $1`,
      [id],
    );
    if (!rows[0]) throw new AppointmentNotFoundError();
    return projectBlock(rows[0]);
  }

  async function readRequest(connection: Queryable, id: string): Promise<AppointmentRequestRecord> {
    const { rows } = await connection.query(
      `select ${requestColumns}
       from shared.appointment_requests r
       join shared.session_offerings s on s.id = r.service_id
       where r.id = $1`,
      [id],
    );
    if (!rows[0]) throw new AppointmentNotFoundError();
    return projectRequest(rows[0]);
  }

  async function publishedService(connection: Queryable, slug: string): Promise<SessionOffering> {
    if (!SERVICE_SLUG.test(slug)) throw new AppointmentNotFoundError();
    const { rows } = await connection.query(
      `select ${serviceColumns} from shared.session_offerings where slug = $1 and is_published = true`,
      [slug],
    );
    if (!rows[0]) throw new AppointmentNotFoundError();
    return projectService(rows[0]);
  }

  async function loadWindows(connection: Queryable): Promise<AvailabilityWindow[]> {
    const { rows } = await connection.query(
      `select ${windowColumns} from shared.availability_windows where is_active = true order by weekday, start_minute`,
    );
    return rows.map(projectWindow);
  }

  async function loadBlocks(connection: Queryable, today: string, lastDate: string): Promise<AvailabilityBlock[]> {
    const { rows } = await connection.query(
      `select ${blockColumns} from shared.availability_blocks
       where ends_on >= $1::date and starts_on <= $2::date
       order by starts_on`,
      [today, lastDate],
    );
    return rows.map(projectBlock);
  }

  async function loadRequests(
    connection: Queryable,
    from: string,
    to: string,
  ): Promise<AvailabilityRequestInterval[]> {
    const { rows } = await connection.query(
      `select starts_at, ends_at, status from shared.appointment_requests
       where status = 'requested' and ends_at > $1 and starts_at < $2`,
      [from, to],
    );
    return rows.map(row => ({
      starts_at: iso(row.starts_at),
      ends_at: iso(row.ends_at),
      status: row.status,
    }));
  }

  async function availabilityData(connection: Queryable, now: Date) {
    const today = localDateString(now, APPOINTMENT_TIMEZONE);
    const lastDate = addDays(today, APPOINTMENT_HORIZON_DAYS - 1);
    const from = now.toISOString();
    const to = new Date(now.getTime() + (APPOINTMENT_HORIZON_DAYS + 2) * 86400000).toISOString();
    const [windows, blocks, requests] = await Promise.all([
      loadWindows(connection),
      loadBlocks(connection, today, lastDate),
      loadRequests(connection, from, to),
    ]);
    return { windows, blocks, requests };
  }

  async function writeService(raw: unknown, actor: string, id?: string): Promise<SessionOffering> {
    if (id) assertId(id);
    const input = parseServiceInput(raw, Boolean(id));
    const user = actorName(actor);
    const client = await pool.connect();
    try {
      await client.query('begin');
      let serviceId = id;
      if (!serviceId) {
        const { rows } = await client.query(
          `insert into shared.session_offerings
            (slug, name, description, duration_min, price_cents, modality, is_published, sort_order, external_booking_url)
           values ($1,$2,$3,$4,$5,$6,$7,$8,$9) returning id`,
          [
            input.slug, input.name, input.description, input.duration_min, input.price_cents,
            input.modality, input.is_published, input.sort_order, input.external_booking_url,
          ],
        );
        serviceId = rows[0].id;
      } else {
        const sets: string[] = [];
        const values: unknown[] = [serviceId];
        for (const field of ['name', 'description', 'duration_min', 'price_cents', 'modality',
          'is_published', 'sort_order', 'external_booking_url'] as const) {
          if (input[field] !== undefined) {
            values.push(input[field]);
            sets.push(`${field} = $${values.length}`);
          }
        }
        const { rowCount } = await client.query(
          `update shared.session_offerings set ${sets.join(', ')} where id = $1`,
          values,
        );
        if (!rowCount) throw new AppointmentNotFoundError();
      }
      await client.query(
        `insert into shared.audit_log (actor, action, entity, entity_id, diff)
         values ($1,$2,'appointment_service',$3,$4::jsonb)`,
        [user, id ? 'appointment.service.update' : 'appointment.service.create', serviceId, JSON.stringify({ changes: input })],
      );
      const result = await readService(client, serviceId!);
      await client.query('commit');
      return result;
    } catch (error) {
      await client.query('rollback');
      if ((error as { code?: string }).code === '23505') {
        throw new AppointmentConflictError('Ya existe un servicio con ese enlace.');
      }
      throw error;
    } finally {
      client.release();
    }
  }

  async function writeWindow(raw: unknown, actor: string, id?: string): Promise<AvailabilityWindow> {
    if (id) assertId(id);
    const input = parseWindowInput(raw, Boolean(id));
    const user = actorName(actor);
    const client = await pool.connect();
    try {
      await client.query('begin');
      let windowId = id;
      if (!windowId) {
        const state = validateWindowState(input);
        const { rows } = await client.query(
          `insert into shared.availability_windows (weekday, start_minute, end_minute, is_active)
           values ($1,$2,$3,$4) returning id`,
          [state.weekday, state.start_minute, state.end_minute, state.is_active],
        );
        windowId = rows[0].id;
      } else {
        const { rows } = await client.query(
          `select ${windowColumns} from shared.availability_windows where id = $1 for update`,
          [windowId],
        );
        if (!rows[0]) throw new AppointmentNotFoundError();
        const merged = validateWindowState({ ...projectWindow(rows[0]), ...input });
        await client.query(
          `update shared.availability_windows
           set weekday = $2, start_minute = $3, end_minute = $4, is_active = $5
           where id = $1`,
          [windowId, merged.weekday, merged.start_minute, merged.end_minute, merged.is_active],
        );
      }
      await client.query(
        `insert into shared.audit_log (actor, action, entity, entity_id, diff)
         values ($1,$2,'availability_window',$3,$4::jsonb)`,
        [user, id ? 'appointment.window.update' : 'appointment.window.create', windowId, JSON.stringify({ changes: input })],
      );
      const result = await readWindow(client, windowId!);
      await client.query('commit');
      return result;
    } catch (error) {
      await client.query('rollback');
      if ((error as { code?: string }).code === '23505') {
        throw new AppointmentConflictError('Ya existe esa ventana semanal.');
      }
      throw error;
    } finally {
      client.release();
    }
  }

  async function removeWindow(id: string, actor: string): Promise<AvailabilityWindow> {
    assertId(id);
    const user = actorName(actor);
    const client = await pool.connect();
    try {
      await client.query('begin');
      const { rows } = await client.query(
        `delete from shared.availability_windows where id = $1 returning ${windowColumns}`,
        [id],
      );
      if (!rows[0]) throw new AppointmentNotFoundError();
      await client.query(
        `insert into shared.audit_log (actor, action, entity, entity_id, diff)
         values ($1,'appointment.window.delete','availability_window',$2,$3::jsonb)`,
        [user, id, JSON.stringify({ deleted: true })],
      );
      await client.query('commit');
      return projectWindow(rows[0]);
    } catch (error) {
      await client.query('rollback');
      throw error;
    } finally {
      client.release();
    }
  }

  async function createBlock(raw: unknown, actor: string): Promise<AvailabilityBlock> {
    const input = parseBlockInput(raw);
    const user = actorName(actor);
    const client = await pool.connect();
    try {
      await client.query('begin');
      const { rows } = await client.query(
        `insert into shared.availability_blocks (starts_on, ends_on, note)
         values ($1,$2,$3) returning ${blockColumns}`,
        [input.starts_on, input.ends_on, input.note],
      );
      await client.query(
        `insert into shared.audit_log (actor, action, entity, entity_id, diff)
         values ($1,'appointment.block.create','availability_block',$2,$3::jsonb)`,
        [user, rows[0].id, JSON.stringify(input)],
      );
      await client.query('commit');
      return projectBlock(rows[0]);
    } catch (error) {
      await client.query('rollback');
      throw error;
    } finally {
      client.release();
    }
  }

  async function removeBlock(id: string, actor: string): Promise<AvailabilityBlock> {
    assertId(id);
    const user = actorName(actor);
    const client = await pool.connect();
    try {
      await client.query('begin');
      const { rows } = await client.query(
        `delete from shared.availability_blocks where id = $1 returning ${blockColumns}`,
        [id],
      );
      if (!rows[0]) throw new AppointmentNotFoundError();
      await client.query(
        `insert into shared.audit_log (actor, action, entity, entity_id, diff)
         values ($1,'appointment.block.delete','availability_block',$2,$3::jsonb)`,
        [user, id, JSON.stringify({ deleted: true })],
      );
      await client.query('commit');
      return projectBlock(rows[0]);
    } catch (error) {
      await client.query('rollback');
      throw error;
    } finally {
      client.release();
    }
  }

  return {
    async snapshot(): Promise<AppointmentsSnapshot> {
      const [services, windows, blocks, requests] = await Promise.all([
        pool.query(`select ${serviceColumns} from shared.session_offerings order by sort_order, name limit 200`),
        pool.query(`select ${windowColumns} from shared.availability_windows order by weekday, start_minute`),
        pool.query(`select ${blockColumns} from shared.availability_blocks order by starts_on desc limit 200`),
        pool.query(
          `select ${requestColumns}
           from shared.appointment_requests r
           join shared.session_offerings s on s.id = r.service_id
           order by r.created_at desc limit 200`,
        ),
      ]);
      return {
        services: services.rows.map(projectService),
        windows: windows.rows.map(projectWindow),
        blocks: blocks.rows.map(projectBlock),
        requests: requests.rows.map(projectRequest),
      };
    },
    createService: (raw: unknown, actor: string) => writeService(raw, actor),
    updateService: (id: string, raw: unknown, actor: string) => writeService(raw, actor, id),
    createWindow: (raw: unknown, actor: string) => writeWindow(raw, actor),
    updateWindow: (id: string, raw: unknown, actor: string) => writeWindow(raw, actor, id),
    deleteWindow: removeWindow,
    createBlock,
    deleteBlock: removeBlock,
    async availability(slug: string, now: Date, limit: number) {
      const service = await publishedService(pool, slug);
      const { windows, blocks, requests } = await availabilityData(pool, now);
      return buildAvailability({
        service: toPublicService(service),
        windows,
        blocks,
        requests,
        now,
        limit,
      });
    },
    async createRequest(raw: unknown, now: Date): Promise<AppointmentRequestRecord> {
      const input: PublicRequestInput = parsePublicRequestInput(raw);
      const client = await pool.connect();
      try {
        await client.query('begin');
        // Serialize request creation so two visitors cannot occupy one slot.
        await client.query(`select pg_advisory_xact_lock(hashtext('shared.appointment_requests'))`);
        const service = await publishedService(client, input.service);
        const { windows, blocks, requests } = await availabilityData(client, now);
        const availability = buildAvailability({
          service: toPublicService(service),
          windows,
          blocks,
          requests,
          now,
          limit: 50,
        });
        const slot = availability.slots.find(candidate => candidate.startsAt === input.startsAt);
        if (!slot) {
          throw new AppointmentConflictError('Ese horario ya no está disponible. Elige otro o escribe por WhatsApp.');
        }
        const { rows } = await client.query(
          `insert into shared.appointment_requests
            (service_id, customer_name, customer_email, customer_phone, notes, starts_at, ends_at, status, consent, consent_at)
           values ($1,$2,$3,$4,$5,$6,$7,'requested',true,$8) returning id`,
          [service.id, input.name, input.email, input.phone, input.notes, slot.startsAt, slot.endsAt, now.toISOString()],
        );
        await client.query(
          `insert into shared.audit_log (actor, action, entity, entity_id, diff)
           values ('public','appointment.request.create','appointment_request',$1,$2::jsonb)`,
          [rows[0].id, JSON.stringify({
            service_id: service.id,
            starts_at: slot.startsAt,
            status: 'requested',
            consent: true,
          })],
        );
        const result = await readRequest(client, rows[0].id);
        await client.query('commit');
        return result;
      } catch (error) {
        await client.query('rollback');
        throw error;
      } finally {
        client.release();
      }
    },
  };
}

export function appointmentsRepository() {
  return createAppointmentsRepository(database());
}
