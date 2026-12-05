-- Additive program administration. Prepared only, apply with explicit approval.
create table if not exists shared.program_settings (
  program_id uuid primary key references shared.programs(id) on delete cascade,
  contact_phone text not null default '',
  enrollment_note text not null default '',
  updated_at timestamptz not null default now()
);
-- Magia I keeps public.course_settings as its only settings source.
create table if not exists shared.program_members (
  program_id uuid not null references shared.programs(id) on delete cascade,
  user_id bigint not null references public.app_users(id) on delete cascade,
  primary key (program_id, user_id)
);
create table if not exists shared.program_enrollments (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references shared.programs(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  status text not null default 'enrolled' check (status in ('enrolled', 'cancelled')),
  created_by text not null,
  created_at timestamptz not null default now(),
  request_id uuid not null unique
);
create table if not exists shared.program_interests (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references shared.programs(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  consent boolean not null check (consent = true),
  consent_note text not null check (length(trim(consent_note)) > 0),
  created_by text not null,
  created_at timestamptz not null default now(),
  request_id uuid not null unique
);
create index if not exists program_enrollments_scope_idx on shared.program_enrollments(program_id, created_at desc);
create index if not exists program_interests_scope_idx on shared.program_interests(program_id, created_at desc);

alter table public.course_payment_attempts add column if not exists program_id uuid references shared.programs(id);
alter table public.manual_payments add column if not exists program_id uuid references shared.programs(id);
alter table public.leads_arcano add column if not exists program_id uuid references shared.programs(id);
alter table public.analytics_events add column if not exists program_id uuid references shared.programs(id);

-- These two legacy payment tables have only ever served Magia I.
update public.course_payment_attempts set program_id = (select id from shared.programs where slug = 'magia-i')
where program_id is null;
update public.manual_payments set program_id = (select id from shared.programs where slug = 'magia-i')
where program_id is null;
-- Existing legacy endpoints omit program_id. Their future writes remain Magia I.
create or replace function shared.legacy_magia_program_id() returns uuid
language sql stable as $$ select id from shared.programs where slug = 'magia-i' $$;
alter table public.course_payment_attempts alter column program_id set default shared.legacy_magia_program_id();
alter table public.manual_payments alter column program_id set default shared.legacy_magia_program_id();
-- Only explicit course paths can be assigned. Arcano events are not course activity.
update public.analytics_events set program_id = (select id from shared.programs where slug = 'magia-i')
where program_id is null and path = '/magia-i';
-- No lead backfill: marketing consent for an arcano reading is not course interest.
create index if not exists course_payments_program_idx on public.course_payment_attempts(program_id);
create index if not exists manual_payments_program_idx on public.manual_payments(program_id);
create index if not exists analytics_program_idx on public.analytics_events(program_id);
