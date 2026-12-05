import { buildWhatsAppUrl } from './links';
import {
  APPOINTMENT_HORIZON_DAYS,
  APPOINTMENT_MIN_NOTICE_HOURS,
  APPOINTMENT_ORIENTATIVE_NOTE,
  formatInstantLabel,
  type AppointmentAvailability,
  type AppointmentRequestRecord,
  type AvailabilityBlock,
  type AvailabilityWindow,
  type SessionOffering,
} from './appointments';
import {
  AppointmentConflictError,
  AppointmentNotFoundError,
  AppointmentValidationError,
  SERVICE_SLUG,
  parsePublicRequestInput,
} from './appointments-validation';
import type { AppointmentsSnapshot } from './appointments-repository';

type SessionUser = { username: string; role: string };

type AdminRepository = {
  snapshot: () => Promise<AppointmentsSnapshot>;
  createService: (raw: unknown, actor: string) => Promise<SessionOffering>;
  updateService: (id: string, raw: unknown, actor: string) => Promise<SessionOffering>;
  createWindow: (raw: unknown, actor: string) => Promise<AvailabilityWindow>;
  updateWindow: (id: string, raw: unknown, actor: string) => Promise<AvailabilityWindow>;
  deleteWindow: (id: string, actor: string) => Promise<AvailabilityWindow>;
  createBlock: (raw: unknown, actor: string) => Promise<AvailabilityBlock>;
  deleteBlock: (id: string, actor: string) => Promise<AvailabilityBlock>;
};

type PublicRepository = {
  availability: (slug: string, now: Date, limit: number) => Promise<AppointmentAvailability>;
  createRequest: (raw: unknown, now: Date) => Promise<AppointmentRequestRecord>;
};

const json = (data: unknown, status = 200) => Response.json(data, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

// Appointment requests contain contact data, so reads stay with the operational roles.
const READ_ROLES = ['owner', 'admin', 'docente'];
const WRITE_ROLES = ['owner', 'admin'];

function sameOrigin(request?: Request): boolean {
  if (!request) return false;
  const origin = request.headers.get('origin');
  if (!origin) return false;
  return origin === new URL(request.url).origin
    && request.headers.get('sec-fetch-site') !== 'cross-site';
}

async function body(request: Request, max = 50_000): Promise<unknown> {
  const text = await request.text();
  if (text.length > max) throw new AppointmentValidationError('Solicitud demasiado grande.');
  return JSON.parse(text) as unknown;
}

export function createAppointmentAdminHandlers(deps: {
  session: () => Promise<SessionUser | null>;
  repository: () => AdminRepository;
}) {
  async function run(
    mutation: boolean,
    action: (actor: string) => Promise<Response>,
    request?: Request,
  ) {
    try {
      const user = await deps.session();
      if (!user) return json({ error: 'No autorizado.' }, 401);
      if (!(mutation ? WRITE_ROLES : READ_ROLES).includes(user.role)) {
        return json({ error: 'Sin permisos.' }, 403);
      }
      if (mutation && !sameOrigin(request)) {
        return json({ error: 'Origen no permitido.' }, 403);
      }
      return await action(user.username);
    } catch (error) {
      if (error instanceof AppointmentValidationError || error instanceof SyntaxError) {
        return json({ error: error.message || 'Datos no válidos.' }, 400);
      }
      if (error instanceof AppointmentNotFoundError) {
        return json({ error: 'Registro no encontrado.' }, 404);
      }
      if (error instanceof AppointmentConflictError) {
        return json({ error: error.message }, 409);
      }
      return json({ error: 'No se pudo procesar la solicitud. Comprueba la conexión y las migraciones.' }, 503);
    }
  }

  return {
    snapshot: () => run(false, async () => json(await deps.repository().snapshot())),
    createService: (request: Request) => run(true, async actor => json({
      service: await deps.repository().createService(await body(request), actor),
    }, 201), request),
    updateService: (request: Request, id: string) => run(true, async actor => json({
      service: await deps.repository().updateService(id, await body(request), actor),
    }), request),
    createWindow: (request: Request) => run(true, async actor => json({
      window: await deps.repository().createWindow(await body(request), actor),
    }, 201), request),
    updateWindow: (request: Request, id: string) => run(true, async actor => json({
      window: await deps.repository().updateWindow(id, await body(request), actor),
    }), request),
    deleteWindow: (request: Request, id: string) => run(true, async actor => json({
      window: await deps.repository().deleteWindow(id, actor),
    }), request),
    createBlock: (request: Request) => run(true, async actor => json({
      block: await deps.repository().createBlock(await body(request), actor),
    }, 201), request),
    deleteBlock: (request: Request, id: string) => run(true, async actor => json({
      block: await deps.repository().deleteBlock(id, actor),
    }), request),
  };
}

export function createAppointmentPublicHandlers(deps: {
  repository: () => PublicRepository;
  now?: () => Date;
}) {
  return {
    async availability(request: Request) {
      try {
        const url = new URL(request.url);
        const service = url.searchParams.get('service') ?? '';
        if (!service || !SERVICE_SLUG.test(service)) {
          return json({ error: 'Elige un servicio válido.' }, 400);
        }
        const rawLimit = url.searchParams.get('limit');
        const limit = rawLimit === null ? 5 : Number(rawLimit);
        if (!Number.isInteger(limit) || limit < 3 || limit > 5) {
          return json({ error: 'El límite debe estar entre 3 y 5.' }, 400);
        }
        const now = deps.now?.() ?? new Date();
        const availability = await deps.repository().availability(service, now, limit);
        return json({
          availability: {
            ...availability,
            timezone: availability.timezone ?? 'America/Bogota',
            horizonDays: availability.horizonDays ?? APPOINTMENT_HORIZON_DAYS,
            minimumNoticeHours: availability.minimumNoticeHours ?? APPOINTMENT_MIN_NOTICE_HOURS,
            orientative: true,
            note: APPOINTMENT_ORIENTATIVE_NOTE,
          },
        });
      } catch (error) {
        if (error instanceof AppointmentValidationError) {
          return json({ error: error.message }, 400);
        }
        if (error instanceof AppointmentNotFoundError) {
          return json({ error: 'Servicio no encontrado o no publicado.' }, 404);
        }
        return json({ error: 'No se pudo consultar la disponibilidad. Intenta de nuevo.' }, 503);
      }
    },

    async request(request: Request) {
      try {
        if (!sameOrigin(request)) return json({ error: 'Origen no permitido.' }, 403);
        const raw = await body(request, 10_000);
        const input = parsePublicRequestInput(raw);
        const now = deps.now?.() ?? new Date();
        const created = await deps.repository().createRequest(input, now);
        const whatsappUrl = buildWhatsAppUrl(
          `Hola, quiero confirmar mi solicitud de ${created.service_name} para ${formatInstantLabel(created.starts_at)}. Solicitud ${created.id}.`,
        );
        return json({
          request: {
            id: created.id,
            status: created.status,
            startsAt: created.starts_at,
            endsAt: created.ends_at,
            service: { slug: created.service_slug, name: created.service_name },
          },
          status: 'requested',
          note: 'Solicitud recibida. No es una cita confirmada: el equipo la revisa y la confirma por WhatsApp.',
          handoff: {
            whatsappUrl,
            note: APPOINTMENT_ORIENTATIVE_NOTE,
          },
        }, 201);
      } catch (error) {
        if (error instanceof AppointmentValidationError || error instanceof SyntaxError) {
          return json({ error: error.message || 'Datos no válidos.' }, 400);
        }
        if (error instanceof AppointmentNotFoundError) {
          return json({ error: 'Servicio no encontrado o no publicado.' }, 404);
        }
        if (error instanceof AppointmentConflictError) {
          return json({ error: error.message || 'Ese horario ya no está disponible. Elige otro o escribe por WhatsApp.' }, 409);
        }
        return json({ error: 'No se pudo registrar la solicitud. Intenta de nuevo o escribe por WhatsApp.' }, 503);
      }
    },
  };
}
