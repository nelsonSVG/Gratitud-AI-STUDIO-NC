import assert from 'node:assert/strict';
import test from 'node:test';
import { parseEventInput, bogotaLocalToISO, isoToBogotaLocal } from './event-validation';

test('new events default to drafts, contain posters and independent channels', () => {
  const event = parseEventInput({ title: 'Ritual', slug: 'ritual', brand: 'almas' });
  assert.equal(event.is_published, false);
  assert.equal(event.image_fit, 'contain');
  assert.equal(event.show_almas, true);
  assert.equal(event.show_gratitud, false);
});
test('slug cannot change, unknown keys and invalid states fail closed', () => {
  for (const body of [{ slug: 'otro' }, { google_event_id: 'x' }, { status: 'draft' }, { capacity_label: 20 }]) {
    assert.throws(() => parseEventInput(body, true));
  }
});
test('Bogota local dates round trip without machine timezone and reject invalid dates', () => {
  assert.equal(bogotaLocalToISO('2026-12-21T19:30'), '2026-12-22T00:30:00.000Z');
  assert.equal(isoToBogotaLocal('2026-12-22T00:30:00.000Z'), '2026-12-21T19:30');
  assert.throws(() => bogotaLocalToISO('2026-02-30T19:30'));
  assert.throws(() => parseEventInput({ starts_at: '2026-12-21T19:30' }, true));
});
test('publishing requires a real date and channel and end must follow start', () => {
  const input = { title: 'Ritual', slug: 'ritual', brand: 'almas', is_published: true };
  assert.throws(() => parseEventInput(input));
  assert.throws(() => parseEventInput({ ...input, starts_at: '2026-12-21T19:30:00-05:00', show_almas: false, show_gratitud: false }));
  assert.throws(() => parseEventInput({ ...input, starts_at: '2026-12-21T19:30:00-05:00', ends_at: '2026-12-21T18:30:00-05:00' }));
  assert.equal(parseEventInput({ ...input, starts_at: '2026-12-21T19:30:00-05:00' }).is_published, true);
});
