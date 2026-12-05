import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppointmentAdminHandlers, createAppointmentPublicHandlers } from './appointments-api';
import {
  AppointmentConflictError,
  AppointmentNotFoundError,
} from './appointments-validation';
import type {
  AppointmentRequestRecord,
  AvailabilityBlock,
  AvailabilityWindow,
  SessionOffering,
} from './appointments';

const id = '6b6f9e83-8a5d-4e17-9a04-2c4a6c86a001';
const serviceRecord: SessionOffering = {
  id,
  slug: 'tarot-terapeutico-evolutivo',
  name: 'Tarot terapéutico y evolutivo',
  description: 'Lectura simbólica.',
  duration_min: 60,
  price_cents: null,
  modality: 'Sesión individual',
  is_published: false,
  sort_order: 0,
  external_booking_url: null,
  created_at: '2026-03-01T12:00:00.000Z',
  updated_at: '2026-03-01T12:00:00.000Z',
};
const windowRecord: AvailabilityWindow = {
  id,
  weekday: 1,
  start_minute: 540,
  end_minute: 720,
  is_active: true,
};
const blockRecord: AvailabilityBlock = {
  id,
  starts_on: '2026-03-02',
  ends_on: '2026-03-02',
  note: '',
};
const requestRecord: AppointmentRequestRecord = {
  id,
  service_id: id,
  service_slug: 'tarot-terapeutico-evolutivo',
  service_name: 'Tarot terapéutico y evolutivo',
  customer_name: 'Ana Pérez',
  customer_email: 'ana@example.com',
  customer_phone: '+57 300 123 4567',
  notes: '',
  starts_at: '2026-03-02T14:00:00.000Z',
  ends_at: '2026-03-02T15:00:00.000Z',
  status: 'requested',
  consent: true,
  created_at: '2026-03-01T12:00:00.000Z',
};

const availability = {
  timezone: 'America/Bogota',
  generatedAt: '2026-03-01T12:00:00.000Z',
  horizonDays: 21,
  minimumNoticeHours: 24,
  orientative: true as const,
  note: 'La disponibilidad es orientativa y se confirma por WhatsApp.',
  service: {
    id,
    slug: 'tarot-terapeutico-evolutivo',
    name: 'Tarot terapéutico y evolutivo',
    description: 'Lectura simbólica.',
    duration_min: 60,
    price_cents: null,
    modality: 'Sesión individual',
    external_booking_url: null,
  },
  slots: [],
};

function makeRepository() {
  let writes = 0;
  return {
    writes: () => writes,
    repository: {
      snapshot: async () => ({ services: [], windows: [], blocks: [], requests: [] }),
      createService: async () => { writes += 1; return serviceRecord; },
      updateService: async () => { writes += 1; return serviceRecord; },
      createWindow: async () => { writes += 1; return windowRecord; },
      updateWindow: async () => { writes += 1; return windowRecord; },
      deleteWindow: async () => { writes += 1; return windowRecord; },
      createBlock: async () => { writes += 1; return blockRecord; },
      deleteBlock: async () => { writes += 1; return blockRecord; },
      availability: async () => availability,
      createRequest: async () => requestRecord,
    },
  };
}

function admin(role: string | null, failure = false) {
  const fake = makeRepository();
  const handlers = createAppointmentAdminHandlers({
    session: async () => role ? { username: 'felipe', role } : null,
    repository: () => ({
      ...fake.repository,
      createService: async () => {
        const created = await fake.repository.createService();
        if (failure) throw new Error('database private detail');
        return created;
      },
    }),
  });
  return { handlers, writes: fake.writes };
}

const adminRequest = (body: unknown, origin: string | null = 'https://www.gratitud.shop') => new Request(
  'https://www.gratitud.shop/api/admin/appointments/services',
  {
    method: 'POST',
    headers: origin ? { origin, 'content-type': 'application/json' } : { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  },
);

test('anonymous admin requests cannot read or mutate', async () => {
  const { handlers } = admin(null);
  assert.equal((await handlers.snapshot()).status, 401);
  assert.equal((await handlers.createService(adminRequest({}))).status, 401);
});

test('operational roles read and only owner/admin mutate', async () => {
  for (const role of ['owner', 'admin', 'docente']) {
    const db = admin(role);
    assert.equal((await db.handlers.snapshot()).status, 200);
    assert.equal((await db.handlers.createService(adminRequest({}))).status, ['owner', 'admin'].includes(role) ? 201 : 403);
    assert.equal(db.writes(), ['owner', 'admin'].includes(role) ? 1 : 0);
  }
  for (const role of ['editor', 'viewer', 'unexpected']) {
    const db = admin(role);
    assert.equal((await db.handlers.snapshot()).status, 403);
    assert.equal((await db.handlers.createService(adminRequest({}))).status, 403);
    assert.equal(db.writes(), 0);
  }
});

test('mutations require an explicit same origin and a valid body', async () => {
  const db = admin('owner');
  assert.equal((await db.handlers.createService(adminRequest({}, null))).status, 403);
  assert.equal((await db.handlers.createService(adminRequest({}, 'https://attacker.example'))).status, 403);
  const cross = adminRequest({});
  cross.headers.set('sec-fetch-site', 'cross-site');
  assert.equal((await db.handlers.createService(cross)).status, 403);
  const malformed = new Request('https://www.gratitud.shop/api/admin/appointments/services', {
    method: 'POST',
    headers: { origin: 'https://www.gratitud.shop' },
    body: '{',
  });
  assert.equal((await db.handlers.createService(malformed)).status, 400);
  assert.equal(db.writes(), 0);
});

test('admin storage failures never leak infrastructure details', async () => {
  const response = await admin('owner', true).handlers.createService(adminRequest({}));
  assert.equal(response.status, 503);
  assert.doesNotMatch(await response.text(), /database|private detail/);
});

test('admin snapshot uses the agreed envelope and no-store cache', async () => {
  const response = await admin('owner').handlers.snapshot();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { services: [], windows: [], blocks: [], requests: [] });
  assert.equal(response.headers.get('cache-control'), 'no-store');
});

test('public availability is anonymous, orientative and validates its query', async () => {
  const handlers = createAppointmentPublicHandlers({
    repository: () => makeRepository().repository,
    now: () => new Date('2026-03-01T12:00:00.000Z'),
  });
  const ok = await handlers.availability(new Request(
    'https://www.almasengratitud.com/api/appointments/availability?service=tarot-terapeutico-evolutivo&limit=5',
  ));
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('cache-control'), 'no-store');
  const body = await ok.json() as { availability: { orientative: boolean; slots: unknown[] } };
  assert.equal(body.availability.orientative, true);
  assert.deepEqual(body.availability.slots, []);

  assert.equal((await handlers.availability(new Request(
    'https://www.almasengratitud.com/api/appointments/availability',
  ))).status, 400);
  assert.equal((await handlers.availability(new Request(
    'https://www.almasengratitud.com/api/appointments/availability?service=tarot&limit=2',
  ))).status, 400);
});

test('public availability maps missing services to 404', async () => {
  const handlers = createAppointmentPublicHandlers({
    repository: () => ({
      ...makeRepository().repository,
      availability: async () => { throw new AppointmentNotFoundError(); },
    }),
  });
  const response = await handlers.availability(new Request(
    'https://www.almasengratitud.com/api/appointments/availability?service=no-existe',
  ));
  assert.equal(response.status, 404);
});

const publicRequest = (body: unknown, origin: string | null = 'https://www.almasengratitud.com') => new Request(
  'https://www.almasengratitud.com/api/appointments/requests',
  {
    method: 'POST',
    headers: origin ? { origin, 'content-type': 'application/json' } : { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  },
);

const validRequest = {
  service: 'tarot-terapeutico-evolutivo',
  name: 'Ana Pérez',
  email: 'ana@example.com',
  phone: '+57 300 123 4567',
  notes: '',
  startsAt: '2026-03-02T14:00:00.000Z',
  consent: true,
};

test('public requests require same origin and explicit consent', async () => {
  const handlers = createAppointmentPublicHandlers({ repository: () => makeRepository().repository });
  assert.equal((await handlers.request(publicRequest({ ...validRequest, consent: false }))).status, 400);
  assert.equal((await handlers.request(publicRequest(validRequest, null))).status, 403);
  assert.equal((await handlers.request(publicRequest(validRequest, 'https://attacker.example'))).status, 403);
  const cross = publicRequest(validRequest);
  cross.headers.set('sec-fetch-site', 'cross-site');
  assert.equal((await handlers.request(cross)).status, 403);
});

test('public requests are stored as requested, never confirmed', async () => {
  const handlers = createAppointmentPublicHandlers({ repository: () => makeRepository().repository });
  const response = await handlers.request(publicRequest(validRequest));
  assert.equal(response.status, 201);
  const body = await response.json() as {
    request: { status: string };
    status: string;
    handoff: { whatsappUrl: string };
  };
  assert.equal(body.status, 'requested');
  assert.equal(body.request.status, 'requested');
  assert.match(body.handoff.whatsappUrl, /^https:\/\/wa\.me\//);
  assert.match(JSON.stringify(body), /no es una cita confirmada/i);
});

test('public requests report collisions without inventing a booking', async () => {
  const handlers = createAppointmentPublicHandlers({
    repository: () => ({
      ...makeRepository().repository,
      createRequest: async () => { throw new AppointmentConflictError(); },
    }),
  });
  const response = await handlers.request(publicRequest(validRequest));
  assert.equal(response.status, 409);
  assert.match(await response.text(), /no está disponible/i);
});
