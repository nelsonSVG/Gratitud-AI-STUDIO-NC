import assert from 'node:assert/strict';
import test from 'node:test';
import {
  APPOINTMENT_TIMEZONE,
  addDays,
  buildAvailability,
  localDateString,
  weekdayIso,
  zonedTimeToUtc,
  zoneOffsetMinutes,
  type AvailabilityWindow,
  type PublicService,
} from './appointments';

const service: PublicService = {
  id: '6b6f9e83-8a5d-4e17-9a04-2c4a6c86a001',
  slug: 'tarot-terapeutico-evolutivo',
  name: 'Tarot terapéutico y evolutivo',
  description: 'Lectura simbólica.',
  duration_min: 60,
  price_cents: null,
  modality: 'Sesión individual',
  external_booking_url: null,
};

const weekdays: AvailabilityWindow[] = [1, 2, 3, 4, 5].map((weekday, index) => ({
  id: `00000000-0000-4000-8000-00000000000${index}`,
  weekday,
  start_minute: 9 * 60,
  end_minute: 12 * 60,
  is_active: true,
}));

const at = (iso: string) => new Date(iso);

test('America/Bogota keeps a deterministic -05:00 offset across DST transitions', () => {
  assert.equal(zoneOffsetMinutes(at('2026-03-08T12:00:00.000Z'), APPOINTMENT_TIMEZONE), -300);
  assert.equal(zoneOffsetMinutes(at('2026-11-01T12:00:00.000Z'), APPOINTMENT_TIMEZONE), -300);
  assert.equal(zonedTimeToUtc('2026-03-08', 9 * 60, APPOINTMENT_TIMEZONE).toISOString(), '2026-03-08T14:00:00.000Z');
  assert.equal(zonedTimeToUtc('2026-11-01', 9 * 60, APPOINTMENT_TIMEZONE).toISOString(), '2026-11-01T14:00:00.000Z');
});

test('zoned conversion is DST-aware for zones that do observe it', () => {
  assert.equal(zonedTimeToUtc('2026-01-15', 9 * 60, 'America/New_York').toISOString(), '2026-01-15T14:00:00.000Z');
  assert.equal(zonedTimeToUtc('2026-07-15', 9 * 60, 'America/New_York').toISOString(), '2026-07-15T13:00:00.000Z');
  assert.throws(() => zonedTimeToUtc('2026-03-08', 2 * 60 + 30, 'America/New_York'));
});

test('calendar helpers stay deterministic across year boundaries', () => {
  assert.equal(weekdayIso('2026-03-02'), 1);
  assert.equal(weekdayIso('2026-03-08'), 7);
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(localDateString(at('2026-03-02T02:00:00.000Z'), APPOINTMENT_TIMEZONE), '2026-03-01');
});

test('availability returns five non-overlapping slots inside the next 21 days', () => {
  const result = buildAvailability({
    service,
    windows: weekdays,
    blocks: [],
    requests: [],
    now: at('2026-03-01T12:00:00.000Z'),
    limit: 5,
  });
  assert.equal(result.slots.length, 5);
  assert.equal(result.slots[0].startsAt, '2026-03-02T14:00:00.000Z');
  assert.equal(result.slots[0].timeLabel, '09:00');
  assert.equal(result.slots[0].endTimeLabel, '10:00');
  assert.equal(result.slots[0].timezone, APPOINTMENT_TIMEZONE);
  for (const slot of result.slots) {
    assert.ok(slot.weekday >= 1 && slot.weekday <= 5);
    assert.ok(Date.parse(slot.startsAt) >= Date.parse('2026-03-02T12:00:00.000Z'));
    assert.ok(Date.parse(slot.startsAt) < Date.parse('2026-03-22T14:00:00.000Z'));
  }
  for (let index = 1; index < result.slots.length; index += 1) {
    assert.ok(Date.parse(result.slots[index].startsAt) >= Date.parse(result.slots[index - 1].endsAt));
  }
});

test('minimum notice excludes slots inside the next 24 hours', () => {
  const result = buildAvailability({
    service,
    windows: weekdays,
    blocks: [],
    requests: [],
    now: at('2026-03-02T13:00:00.000Z'),
    limit: 5,
  });
  assert.equal(result.slots[0].date, '2026-03-03');
  assert.ok(result.slots.every(slot => Date.parse(slot.startsAt) >= Date.parse('2026-03-03T13:00:00.000Z')));
});

test('blocked dates and requested appointments remove colliding slots', () => {
  const blocked = buildAvailability({
    service,
    windows: weekdays,
    blocks: [{ id: 'block', starts_on: '2026-03-02', ends_on: '2026-03-02', note: 'Viaje' }],
    requests: [],
    now: at('2026-03-01T12:00:00.000Z'),
    limit: 5,
  });
  assert.ok(blocked.slots.every(slot => slot.date !== '2026-03-02'));

  const collision = buildAvailability({
    service,
    windows: weekdays,
    blocks: [],
    requests: [{ starts_at: '2026-03-02T14:00:00.000Z', ends_at: '2026-03-02T15:00:00.000Z', status: 'requested' }],
    now: at('2026-03-01T12:00:00.000Z'),
    limit: 5,
  });
  assert.ok(collision.slots.every(slot => slot.startsAt !== '2026-03-02T14:00:00.000Z'));
  assert.equal(collision.slots[0].startsAt, '2026-03-02T15:00:00.000Z');
});

test('the horizon never returns slots beyond 21 local days', () => {
  const result = buildAvailability({
    service,
    windows: weekdays,
    blocks: [],
    requests: [],
    now: at('2026-03-01T12:00:00.000Z'),
    limit: 50,
  });
  const lastDate = addDays('2026-03-01', 20);
  assert.ok(result.slots.length > 5);
  assert.ok(result.slots.every(slot => slot.date <= lastDate));
  assert.equal(result.slots.at(-1)?.date, '2026-03-20');
});
