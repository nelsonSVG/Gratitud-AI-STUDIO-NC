-- 036 · Motor de funnels versionado.
-- Aditivo e idempotente.
--
-- Un funnel tiene versiones inmutables. Solo una puede estar publicada. El sitio
-- público lee siempre la versión publicada; el panel edita borradores y publica.

create table if not exists gratitud.funnels (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists gratitud.funnel_versions (
  id uuid primary key default gen_random_uuid(),
  funnel_id uuid not null references gratitud.funnels(id) on delete cascade,
  version integer not null,
  status text not null check (status in ('draft', 'published', 'archived')),
  config jsonb not null,
  created_by text,
  created_at timestamptz not null default now(),
  published_at timestamptz,
  unique (funnel_id, version)
);

create unique index if not exists funnel_versions_one_published
  on gratitud.funnel_versions (funnel_id)
  where status = 'published';

insert into gratitud.funnels (slug, name)
values ('kit-navidad', 'Kit Navidad')
on conflict (slug) do nothing;

with funnel as (
  select id from gratitud.funnels where slug = 'kit-navidad'
)
insert into gratitud.funnel_versions (funnel_id, version, status, config, created_by, published_at)
select funnel.id, 1, 'published',
  jsonb_build_object(
    'limits', jsonb_build_object('maxQuantity', 10, 'maxExtrasPerCoffee', 10),
    'extras', jsonb_build_object('enabled', true, 'excludedSlugs', jsonb_build_array()),
    'upsell', jsonb_build_object('enabled', true, 'slug', 'competencia-papayo'),
    'downsell', jsonb_build_object('enabled', true, 'slug', 'golden-blend')
  ),
  'migracion', now()
from funnel
where not exists (
  select 1 from gratitud.funnel_versions v where v.funnel_id = funnel.id
);
