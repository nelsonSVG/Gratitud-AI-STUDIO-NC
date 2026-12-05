import type { Pool, PoolClient } from 'pg';
import { database } from './db';
import {
  PROGRAM_ID, ProgramActor, ProgramConflictError, ProgramNotFoundError,
  ProgramValidationError, object, parseProgramInput, text,
} from './programs-validation';
export type ProgramSummary = { id: string; title: string; slug: string; status: string; modules_count: number };
export type ProgramDetail = ProgramSummary & ReturnType<typeof parseProgramInput> & {
  revision: string; legacy_settings: boolean; members: string[];
  enrollments: { id: string; full_name: string; email: string | null; phone: string | null; status: string; source: string }[];
  interests: { id: string; full_name: string; email: string | null; phone: string | null; consent_note: string }[];
  metrics: { enrollments: number; interests: number; events: number; approved_payments: number; revenue_cents: string };
};
type Connection = Pick<Pool, 'query'> | Pick<PoolClient, 'query'>;
const allowed = (actor: ProgramActor) => {
  if (!['owner', 'admin'].includes(actor.role)) throw new ProgramValidationError('Sin permisos de escritura.');
};
function assertId(id: string) {
  if (!PROGRAM_ID.test(id)) throw new ProgramValidationError('Identificador no válido.');
}
function scope(actor: ProgramActor) {
  if (['owner', 'admin'].includes(actor.role)) return 'true';
  if (actor.role === 'docente') return 'exists (select 1 from shared.program_members pm where pm.program_id=p.id and pm.user_id=$1::bigint)';
  throw new ProgramNotFoundError();
}
const moduleSelect = `coalesce((select jsonb_agg(jsonb_build_object(
  'title',m.title,'summary',coalesce(m.summary,''),'focus',coalesce(m.focus,''),
  'activity',coalesce(m.activity,''),'goal',coalesce(m.goal,''),'safety_note',coalesce(m.safety_note,''),
  'lessons',coalesce((select jsonb_agg(jsonb_build_object('title',l.title,
    'content',coalesce(l.content,''),'video_url',coalesce(l.video_url,''),
    'duration_label',coalesce(l.duration_label,''),'is_free',l.is_free) order by l.position)
    from shared.program_lessons l where l.module_id=m.id),'[]'::jsonb)) order by m.position)
  from shared.program_modules m where m.program_id=p.id),'[]'::jsonb) as modules`;
export function createProgramsRepository(pool: Pool) {
  async function read(id: string, actor: ProgramActor, connection: Connection = pool): Promise<ProgramDetail> {
    assertId(id);
    const filter = scope(actor);
    const values = actor.role === 'docente' ? [actor.id, id] : [id];
    const result = await connection.query(
      `select p.*, ${moduleSelect} from shared.programs p where ${filter} and p.id=$${values.length} and p.brand='almas'`, values);
    const p = result.rows[0];
    if (!p) throw new ProgramNotFoundError();
    const settings = await connection.query('select contact_phone,enrollment_note from shared.program_settings where program_id=$1', [id]);
    const members = await connection.query(
      `select u.username from shared.program_members pm join public.app_users u on u.id=pm.user_id
       where pm.program_id=$1 and u.active=true order by u.username`, [id]);
    const enrollments = await connection.query(
      `select id::text,full_name,email,phone,status,'manual' as source from shared.program_enrollments where program_id=$1
       union all select reference,coalesce(full_name,''),email,phone,status,'Wompi' as source
       from public.course_payment_attempts where program_id=$1 and reference not like 'magia-demo-%'
       union all select id::text,full_name,email,phone,status,'Pago manual' as source
       from public.manual_payments where program_id=$1 and coalesce(reference,'') not like 'magia-demo-%'
       limit 1000`, [id]);
    const interests = await connection.query(
      'select id,full_name,email,phone,consent_note from shared.program_interests where program_id=$1 and consent=true order by created_at desc limit 1000', [id]);
    const metrics = await connection.query(
      `select
       (select count(*) from shared.program_enrollments where program_id=$1 and status='enrolled')::int as enrollments,
       (select count(*) from shared.program_interests where program_id=$1 and consent=true)::int as interests,
       (select count(*) from public.analytics_events where program_id=$1)::int as events,
       (select count(*) from (
         select amount_in_cents from public.course_payment_attempts where program_id=$1 and status='APPROVED' and reference not like 'magia-demo-%'
         union all select amount_in_cents from public.manual_payments where program_id=$1 and status='APPROVED' and coalesce(reference,'') not like 'magia-demo-%'
       ) payments)::int as approved_payments,
       (select coalesce(sum(amount_in_cents),0)::text from (
         select amount_in_cents from public.course_payment_attempts where program_id=$1 and status='APPROVED' and reference not like 'magia-demo-%'
         union all select amount_in_cents from public.manual_payments where program_id=$1 and status='APPROVED' and coalesce(reference,'') not like 'magia-demo-%'
       ) payments) as revenue_cents`, [id]);
    return { ...p, start_date: p.start_date ? new Date(p.start_date).toISOString().slice(0, 10) : null,
      revision: new Date(p.updated_at).toISOString(), legacy_settings: p.slug === 'magia-i',
      settings: p.slug === 'magia-i' ? undefined : (settings.rows[0] ?? { contact_phone: '', enrollment_note: '' }),
      members: members.rows.map(row => row.username), enrollments: enrollments.rows,
      interests: interests.rows, metrics: metrics.rows[0] } as ProgramDetail;
  }
  async function write(raw: unknown, actor: ProgramActor, id?: string) {
    allowed(actor);
    if (id) assertId(id);
    const input = parseProgramInput(raw, Boolean(id));
    const client = await pool.connect();
    try {
      await client.query('begin');
      if (id) {
        const { rows } = await client.query("select slug,updated_at from shared.programs where id=$1 and brand='almas' for update", [id]);
        if (!rows[0]) throw new ProgramNotFoundError();
        if (new Date(rows[0].updated_at).toISOString() !== new Date(input.revision!).toISOString()) {
          throw new ProgramConflictError('Otra persona modificó el programa. Recarga antes de guardar.');
        }
        if (rows[0].slug === 'magia-i' && input.settings) throw new ProgramValidationError('Magia I conserva sus ajustes históricos.');
        await client.query(
          `update shared.programs set title=$2,subtitle=$3,summary=$4,modality=$5,schedule_label=$6,
           duration_label=$7,start_date=$8,price_cents=$9,status=$10,is_published=$11,modules_count=$12 where id=$1`,
          [id,input.title,input.subtitle,input.summary,input.modality,input.schedule_label,input.duration_label,
            input.start_date,input.price_cents,input.status,input.status==='published',input.modules.length]);
      } else {
        const result = await client.query(
          `insert into shared.programs (slug,brand,title,subtitle,summary,modality,schedule_label,
           duration_label,start_date,price_cents,status,is_published,modules_count)
           values ($1,'almas',$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) returning id`,
          [input.slug,input.title,input.subtitle,input.summary,input.modality,input.schedule_label,input.duration_label,
            input.start_date,input.price_cents,input.status,input.status==='published',input.modules.length]);
        id = result.rows[0].id;
      }
      // Full document save under a revision lock. Lessons have no external references.
      await client.query('delete from shared.program_modules where program_id=$1', [id]);
      for (const [index, m] of input.modules.entries()) {
        const moduleRow = await client.query(
          `insert into shared.program_modules (program_id,position,title,summary,focus,activity,goal,safety_note)
           values ($1,$2,$3,$4,$5,$6,$7,$8) returning id`, [id,index+1,m.title,m.summary,m.focus,m.activity,m.goal,m.safety_note]);
        for (const [position,l] of m.lessons.entries()) await client.query(
          `insert into shared.program_lessons (module_id,position,title,content,video_url,duration_label,is_free)
           values ($1,$2,$3,$4,$5,$6,$7)`, [moduleRow.rows[0].id,position+1,l.title,l.content,l.video_url,l.duration_label,l.is_free]);
      }
      if (input.settings) await client.query(
        `insert into shared.program_settings (program_id,contact_phone,enrollment_note) values ($1,$2,$3)
         on conflict (program_id) do update set contact_phone=$2,enrollment_note=$3,updated_at=now()`,
        [id,input.settings.contact_phone,input.settings.enrollment_note]);
      if (input.members !== undefined) {
        const staff = input.members.length ? await client.query(
          "select id from public.app_users where username=any($1::text[]) and active=true and role='docente'", [input.members]) : { rows: [] };
        if (staff.rows.length !== input.members.length) throw new ProgramValidationError('Asigna solo usuarios docentes activos.');
        await client.query('delete from shared.program_members where program_id=$1', [id]);
        for (const member of staff.rows) await client.query(
          'insert into shared.program_members (program_id,user_id) values ($1,$2)', [id,member.id]);
      }
      await client.query(
        `insert into shared.audit_log (actor,action,entity,entity_id,diff) values ($1,$2,'program',$3,$4::jsonb)`,
        [actor.username, input.revision ? 'program.update' : 'program.create', id, JSON.stringify({ status: input.status, modules: input.modules.length })]);
      const result = await read(id!, actor, client);
      await client.query('commit');
      return result;
    } catch (error) {
      await client.query('rollback');
      if ((error as { code?: string }).code === '23505') throw new ProgramConflictError('El identificador ya existe.');
      throw error;
    } finally { client.release(); }
  }
  return {
    async list(actor: ProgramActor) {
      const filter = scope(actor);
      const { rows } = await pool.query(
        `select p.id,p.slug,p.title,p.status,p.modules_count from shared.programs p
         where ${filter} and p.brand='almas' order by p.sort_order,p.title limit 500`, actor.role === 'docente' ? [actor.id] : []);
      return rows as ProgramSummary[];
    },
    get: read,
    create: (raw: unknown, actor: ProgramActor) => write(raw, actor),
    update: (id: string, raw: unknown, actor: ProgramActor) => write(raw, actor, id),
    async addRecord(id: string, kind: 'enrollments' | 'interests', raw: unknown, actor: ProgramActor) {
      allowed(actor); assertId(id);
      const value = object(raw);
      const name = text(value.full_name, 200, true);
      const email = text(value.email, 254);
      const phone = text(value.phone, 50);
      if (!email && !phone) throw new ProgramValidationError('Añade correo o teléfono.');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ProgramValidationError('Correo no válido.');
      const requestId = text(value.request_id, 36, true);
      if (!PROGRAM_ID.test(requestId)) throw new ProgramValidationError('Clave de solicitud requerida.');
      if (value.confirmed !== true) throw new ProgramValidationError('Confirma el registro manual.');
      const note = kind === 'interests' ? text(value.consent_note, 1000, true) : '';
      if (kind === 'interests' && value.consent !== true) throw new ProgramValidationError('La autorización de contacto es obligatoria.');
      const client = await pool.connect();
      try {
        await client.query('begin');
        const program = await client.query("select slug from shared.programs where id=$1 and brand='almas' for share", [id]);
        if (!program.rows[0]) throw new ProgramNotFoundError();
        if (kind === 'enrollments' && program.rows[0].slug === 'magia-i') throw new ProgramValidationError('Registra los pagos de Magia I desde su flujo histórico.');
        const table = kind === 'interests' ? 'shared.program_interests' : 'shared.program_enrollments';
        const added = await client.query(
          `insert into ${table} (program_id,full_name,email,phone,created_by,request_id${kind==='interests'?',consent,consent_note':''})
           values ($1,$2,$3,$4,$5,$6${kind==='interests'?',true,$7':''}) on conflict (request_id) do nothing returning id`,
          [id,name,email || null,phone || null,actor.username,requestId,...(kind==='interests'?[note]:[])]);
        let record = added.rows[0];
        if (!record) {
          const prior = await client.query(
            `select id from ${table} where request_id=$1 and program_id=$2 and full_name=$3
             and coalesce(email,'')=$4 and coalesce(phone,'')=$5 and created_by=$6${kind==='interests'?' and consent_note=$7':''}`,
            [requestId,id,name,email,phone,actor.username,...(kind==='interests'?[note]:[])]);
          record = prior.rows[0];
          if (!record) throw new ProgramConflictError('La solicitud ya fue utilizada con otros datos.');
        } else await client.query(
          `insert into shared.audit_log(actor,action,entity,entity_id) values ($1,$2,'program',$3)`,
          [actor.username,`program.${kind}.create`,id]);
        await client.query('commit');
        return record;
      } catch(error) { await client.query('rollback'); throw error; }
      finally { client.release(); }
    },
  };
}
export function programsRepository() { return createProgramsRepository(database()); }
