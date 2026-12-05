import assert from 'node:assert/strict';
import test from 'node:test';
import type { Pool } from 'pg';
import { createEventsRepository, eventToSharedEvent, type EventRecord } from './events';

const id = 'bff03f65-e34b-431b-9742-a456f023d000';
const row = { id, slug: 'ritual', title: 'Ritual', brand: 'almas', starts_at: new Date('2026-12-22T00:30:00Z'),
  ends_at: null, is_published: false, status: 'por_confirmar', show_gratitud: true, show_almas: true,
  image_fit: 'contain', media_id: null, image_url: '/poster.jpg', venue_status: 'por_confirmar' };
function storage(auditFails = false, mediaExists = true) {
  const calls: { sql: string; values?: unknown[] }[] = [];
  let released = false;
  const client = {
    async query(sql: string, values?: unknown[]) {
      calls.push({ sql, values });
      if (sql.includes('shared.audit_log') && auditFails) throw new Error('infrastructure');
      if (sql.includes('from shared.media_assets')) return { rows: mediaExists ? [{ id }] : [] };
      if (sql.includes('insert into shared.events')) return { rows: [{ id }] };
      if (sql.includes('from shared.events')) return { rows: [row] };
      return { rows: [] };
    }, release() { released = true; },
  };
  return { calls, released: () => released, repo: createEventsRepository({
    query: client.query, connect: async () => client,
  } as unknown as Pool) };
}
test('create writes event and audit atomically and returns serializable timestamps', async () => {
  const db = storage();
  const result = await db.repo.create({ title: 'Ritual', slug: 'ritual', brand: 'almas' }, 'felipe');
  assert.equal(result.starts_at, '2026-12-22T00:30:00.000Z');
  assert.ok(db.calls.findIndex(c => c.sql.includes('shared.audit_log')) < db.calls.findIndex(c => c.sql === 'commit'));
  assert.equal(db.calls.at(-1)?.sql, 'commit');
  assert.equal(db.released(), true);
});
test('audit failure rolls back and media must reference an existing image', async () => {
  const db = storage(true);
  await assert.rejects(db.repo.create({ title: 'Ritual', slug: 'ritual', brand: 'almas' }, 'felipe'));
  assert.equal(db.calls.at(-1)?.sql, 'rollback');
  const missing = storage(false, false);
  await assert.rejects(missing.repo.update(id, { media_id: id }, 'felipe'), /imagen/i);
  assert.equal(missing.calls.at(-1)?.sql, 'rollback');
});
test('partial updates lock row and publication validates merged state', async () => {
  const db = storage();
  await assert.rejects(db.repo.update(id, { is_published: true, starts_at: null }, 'felipe'));
  assert.ok(db.calls.some(c => c.sql.includes('for update')));
  assert.equal(db.calls.at(-1)?.sql, 'rollback');
});
test('public query filters publication and display channel not organizer', async () => {
  const db = storage();
  await db.repo.listPublished('gratitud');
  assert.match(db.calls[0].sql, /is_published = true/);
  assert.match(db.calls[0].sql, /show_gratitud = true/);
  assert.doesNotMatch(db.calls[0].sql, /e.brand =/);
});
test('adapter derives Bogota date from timestamps and never makes dates for undated events', () => {
  const event = eventToSharedEvent({ ...row, starts_at: row.starts_at.toISOString() } as EventRecord);
  assert.equal(event.dateShortDay, '21');
  assert.match(event.dateTimeLabel, /2026/);
  assert.equal(event.organizerBrand, 'almas');
  assert.equal(event.imageFit, 'contain');
  const undated = eventToSharedEvent({ ...row, starts_at: null } as EventRecord);
  assert.equal(undated.dateShortDay, undefined);
  assert.equal(undated.dateTimeLabel, 'Fecha por confirmar');
});
