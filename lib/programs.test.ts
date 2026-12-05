import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseProgramInput, ProgramValidationError } from './programs-validation';
import { createProgramHandlers } from './programs-api';
import { createProgramsRepository } from './programs';
import type { Pool } from 'pg';

const id = '12345678-1234-4234-8234-123456789012';
const input = { title: 'Curso nuevo', slug: 'curso-nuevo', status: 'draft', modules: [] };
test('program input rejects unsafe slugs, prices, video URLs and incomplete lessons', () => {
  assert.equal(parseProgramInput(input).title, 'Curso nuevo');
  for (const patch of [
    { slug: '../curso' }, { price_cents: -1 }, { status: 'live' },
    { modules: [{ title: 'Uno', lessons: [{ title: 'Vídeo', video_url: 'javascript:alert(1)' }] }] },
    { modules: [{ title: 'Uno', lessons: [{ title: '' }] }] },
    { settings: { checkout_enabled: true } },
  ]) assert.throws(() => parseProgramInput({ ...input, ...patch }), ProgramValidationError);
});
test('updates require a revision and do not allow changing the slug', () => {
  assert.throws(() => parseProgramInput(input, true), ProgramValidationError);
  assert.throws(() => parseProgramInput({ ...input, revision: '2026-12-04T10:00:00Z' }, true), ProgramValidationError);
});

const session = { id: '12', username: 'staff', role: 'admin' };
function handlers(user: typeof session | null = session) {
  const calls: unknown[] = [];
  return { calls, api: createProgramHandlers({
    session: async () => user,
    repository: () => ({
      list: async actor => { calls.push(actor); return []; },
      get: async (programId, actor) => { calls.push([programId, actor]); return { id: programId }; },
      create: async body => { calls.push(body); return { id }; },
      update: async () => ({ id }),
      addRecord: async () => ({ id }),
    }),
  }) };
}
const request = (origin?: string) => new Request('https://site.test/api/admin/programs', {
  method: 'POST', headers: origin ? { origin } : {}, body: JSON.stringify(input),
});
test('API rejects anonymous requests and requires same-origin owner/admin writes', async () => {
  assert.equal((await handlers(null).api.list()).status, 401);
  assert.equal((await handlers().api.create(request())).status, 403);
  assert.equal((await handlers().api.create(request('https://evil.test'))).status, 403);
  const teacher = handlers({ ...session, role: 'docente' });
  assert.equal((await teacher.api.create(request('https://site.test'))).status, 403);
  assert.equal(teacher.calls.length, 0);
  assert.equal((await handlers().api.create(request('https://site.test'))).status, 201);
});
test('API forwards identity for scoped reads and blocks editor/viewer access', async () => {
  const teacher = handlers({ ...session, role: 'docente' });
  assert.equal((await teacher.api.get(id)).status, 200);
  assert.deepEqual(teacher.calls[0], [id, { ...session, role: 'docente' }]);
  assert.equal((await handlers({ ...session, role: 'viewer' }).api.list()).status, 403);
});
test('repository filters teacher list by membership and denies unassigned detail before private queries', async () => {
  const queries: { sql: string; values: unknown[] }[] = [];
  const pool = { query: async (sql: string, values: unknown[]) => {
    queries.push({ sql, values }); return { rows: [] };
  } } as unknown as Pool;
  const repo = createProgramsRepository(pool);
  await repo.list({ ...session, role: 'docente' });
  assert.match(queries[0].sql, /program_members/);
  assert.ok(queries[0].values.includes('12'));
  await assert.rejects(() => repo.get(id, { ...session, role: 'docente' }));
  assert.equal(queries.length, 2);
  assert.match(queries[1].sql, /program_members/);
});
test('migration preserves legacy payment attribution without treating arcano leads as course interest', () => {
  const sql = readFileSync(new URL('../db/unified/025_program_management.sql', import.meta.url), 'utf8');
  assert.match(sql, /user_id bigint.*public\.app_users/i);
  assert.match(sql, /create table if not exists shared\.program_settings/i);
  assert.match(sql, /create table if not exists shared\.program_enrollments/i);
  assert.match(sql, /alter table public\.course_payment_attempts alter column program_id set default/i);
  assert.doesNotMatch(sql, /update public\.leads_arcano/i);
  assert.doesNotMatch(sql, /insert into shared\.program_settings[\s\S]*select[\s\S]*course_settings/i);
});
