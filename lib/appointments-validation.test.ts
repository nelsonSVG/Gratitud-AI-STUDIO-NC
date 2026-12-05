import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AppointmentValidationError,
  parseBlockInput,
  parsePublicRequestInput,
  parseServiceInput,
  parseWindowInput,
  validateWindowState,
} from './appointments-validation';

const service = {
  slug: 'sanaciones-energeticas',
  name: 'Sanaciones energéticas',
  description: 'Acompañamiento sereno.',
  duration_min: 60,
  price_cents: null,
  modality: 'Presencial o a distancia',
  is_published: false,
  sort_order: 1,
  external_booking_url: null,
};

test('service input accepts the agreed fields and a null price', () => {
  const parsed = parseServiceInput(service);
  assert.equal(parsed.slug, 'sanaciones-energeticas');
  assert.equal(parsed.duration_min, 60);
  assert.equal(parsed.price_cents, null);
  assert.equal(parsed.is_published, false);
});

test('service input accepts only allowlisted https booking links', () => {
  const cal = parseServiceInput({ ...service, external_booking_url: 'https://cal.com/felipe/sesion' });
  assert.equal(cal.external_booking_url, 'https://cal.com/felipe/sesion');
  const calendly = parseServiceInput({ ...service, external_booking_url: 'https://calendly.com/felipe/sesion' });
  assert.equal(calendly.external_booking_url, 'https://calendly.com/felipe/sesion');
  for (const url of [
    'http://cal.com/felipe',
    'https://cal.com.evil.example/felipe',
    'https://evil.example/felipe',
    'https://user:pass@cal.com/felipe',
    'https://cal.com:8443/felipe',
  ]) {
    assert.throws(() => parseServiceInput({ ...service, external_booking_url: url }), AppointmentValidationError);
  }
});

test('service input rejects unknown fields, short durations and invalid slugs', () => {
  assert.throws(() => parseServiceInput({ ...service, admin: true }), AppointmentValidationError);
  assert.throws(() => parseServiceInput({ ...service, duration_min: 10 }), AppointmentValidationError);
  assert.throws(() => parseServiceInput({ ...service, duration_min: 60.5 }), AppointmentValidationError);
  assert.throws(() => parseServiceInput({ ...service, slug: 'Mayúsculas' }), AppointmentValidationError);
  assert.throws(() => parseServiceInput({ ...service, price_cents: -1 }), AppointmentValidationError);
});

test('service updates never change the slug', () => {
  assert.throws(() => parseServiceInput({ slug: 'otro' }, true), AppointmentValidationError);
  assert.deepEqual(parseServiceInput({ is_published: true }, true), { is_published: true });
});

test('weekly windows use ISO weekdays and valid local minutes', () => {
  const parsed = parseWindowInput({ weekday: 1, start_minute: 540, end_minute: 720, is_active: true });
  assert.deepEqual(parsed, { weekday: 1, start_minute: 540, end_minute: 720, is_active: true });
  assert.throws(() => parseWindowInput({ weekday: 0, start_minute: 540, end_minute: 720 }), AppointmentValidationError);
  assert.throws(() => parseWindowInput({ weekday: 8, start_minute: 540, end_minute: 720 }), AppointmentValidationError);
  assert.throws(() => parseWindowInput({ weekday: 1, start_minute: 720, end_minute: 720 }), AppointmentValidationError);
  assert.throws(() => parseWindowInput({ weekday: 1, start_minute: 540, end_minute: 1441 }), AppointmentValidationError);
});

test('window updates validate the merged state', () => {
  const parsed = parseWindowInput({ end_minute: 600 }, true);
  assert.deepEqual(parsed, { end_minute: 600 });
  assert.throws(
    () => validateWindowState({ weekday: 1, start_minute: 600, end_minute: 600, is_active: true }),
    AppointmentValidationError,
  );
});

test('blocked dates are valid calendar ranges of at most one year', () => {
  const parsed = parseBlockInput({ starts_on: '2026-03-02', ends_on: '2026-03-03', note: 'Viaje' });
  assert.deepEqual(parsed, { starts_on: '2026-03-02', ends_on: '2026-03-03', note: 'Viaje' });
  assert.throws(() => parseBlockInput({ starts_on: '2026-02-30' }), AppointmentValidationError);
  assert.throws(() => parseBlockInput({ starts_on: '2026-03-03', ends_on: '2026-03-02' }), AppointmentValidationError);
  assert.throws(() => parseBlockInput({ starts_on: '2026-01-01', ends_on: '2027-06-01' }), AppointmentValidationError);
});

test('public requests require explicit consent, contact data and a UTC slot timestamp', () => {
  const valid = {
    service: 'sanaciones-energeticas',
    name: 'Ana Pérez',
    email: 'ana@example.com',
    phone: '+57 300 123 4567',
    notes: 'Prefiero en la mañana.',
    startsAt: '2026-03-02T14:00:00.000Z',
    consent: true,
  };
  assert.equal(parsePublicRequestInput(valid).consent, true);
  assert.throws(() => parsePublicRequestInput({ ...valid, consent: false }), AppointmentValidationError);
  assert.throws(() => parsePublicRequestInput({ ...valid, consent: undefined }), AppointmentValidationError);
  assert.throws(() => parsePublicRequestInput({ ...valid, email: 'no-es-correo' }), AppointmentValidationError);
  assert.throws(() => parsePublicRequestInput({ ...valid, phone: '12' }), AppointmentValidationError);
  assert.throws(() => parsePublicRequestInput({ ...valid, startsAt: '2026-03-02T09:00:00-05:00' }), AppointmentValidationError);
  assert.throws(() => parsePublicRequestInput({ ...valid, startsAt: '2026-02-30T14:00:00.000Z' }), AppointmentValidationError);
  assert.throws(() => parsePublicRequestInput({ ...valid, confirmed: true }), AppointmentValidationError);
});
