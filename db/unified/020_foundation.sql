-- 020 · Cimientos del proyecto unificado Gratitud + Almas.
-- Aditivo e idempotente. No mueve ni renombra las tablas existentes de Almas.
-- Esquemas: gratitud (catálogo), shared (contenido y asistentes).

create schema if not exists gratitud;
create schema if not exists shared;

create or replace function shared.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================
-- CATÁLOGO DE CAFÉS
-- ============================================================

create table if not exists gratitud.coffees (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  commercial_name text not null,
  variety text not null default '',
  process text not null default '',
  edition text,
  presentation text not null default '250g',
  tasting_notes text not null default '',
  region text,
  country text,
  price_cents integer check (price_cents is null or price_cents >= 0),
  stock_units integer check (stock_units is null or stock_units >= 0),
  inventory_status text not null default 'pendiente'
    check (inventory_status in ('disponible', 'agotado', 'pendiente')),
  recommended_bag text not null default 'azul-petroleo',
  template_style text not null default 'editorial',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists coffees_published_order_idx
  on gratitud.coffees (is_published, sort_order);

drop trigger if exists coffees_touch_updated_at on gratitud.coffees;
create trigger coffees_touch_updated_at
  before update on gratitud.coffees
  for each row execute function shared.touch_updated_at();

create table if not exists gratitud.coffee_labels (
  coffee_id uuid primary key references gratitud.coffees(id) on delete cascade,
  template_style text not null default 'editorial',
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists gratitud.inventory_movements (
  id bigserial primary key,
  coffee_id uuid not null references gratitud.coffees(id) on delete cascade,
  delta integer not null,
  reason text not null default 'ajuste',
  note text,
  created_by text,
  created_at timestamptz not null default now()
);

create index if not exists inventory_movements_coffee_idx
  on gratitud.inventory_movements (coffee_id, created_at desc);

-- ============================================================
-- MEDIOS
-- ============================================================

create table if not exists shared.media_assets (
  id uuid primary key default gen_random_uuid(),
  url text not null unique,
  pathname text,
  mime_type text not null,
  bytes integer check (bytes is null or bytes >= 0),
  width integer,
  height integer,
  alt text not null default '',
  brand text not null default 'shared'
    check (brand in ('gratitud', 'almas', 'shared')),
  kind text not null default 'image',
  uploaded_by text,
  created_at timestamptz not null default now()
);

create index if not exists media_assets_created_idx
  on shared.media_assets (created_at desc);

create table if not exists gratitud.coffee_media (
  coffee_id uuid not null references gratitud.coffees(id) on delete cascade,
  media_id uuid not null references shared.media_assets(id) on delete cascade,
  role text not null default 'gallery',
  sort_order integer not null default 0,
  primary key (coffee_id, media_id)
);

-- ============================================================
-- EVENTOS
-- ============================================================

create table if not exists shared.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  brand text not null check (brand in ('gratitud', 'almas')),
  title text not null,
  subtitle text,
  description text,
  starts_at timestamptz,
  ends_at timestamptz,
  time_label text,
  organizer_label text,
  venue_label text,
  venue_status text not null default 'por_confirmar'
    check (venue_status in ('por_confirmar', 'confirmado')),
  price_cents integer check (price_cents is null or price_cents >= 0),
  price_label text,
  capacity_label text,
  status text not null default 'por_confirmar'
    check (status in ('por_confirmar', 'confirmado', 'proximamente', 'agotado', 'cancelado')),
  image_id uuid references shared.media_assets(id) on delete set null,
  image_url text,
  image_fit text not null default 'cover' check (image_fit in ('cover', 'contain')),
  year_status text,
  cta_label text,
  whatsapp_context text,
  google_event_id text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_published_start_idx
  on shared.events (is_published, starts_at);

drop trigger if exists events_touch_updated_at on shared.events;
create trigger events_touch_updated_at
  before update on shared.events
  for each row execute function shared.touch_updated_at();

-- ============================================================
-- PROGRAMAS Y CURSOS
-- ============================================================

create table if not exists shared.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  brand text not null check (brand in ('gratitud', 'almas')),
  title text not null,
  subtitle text,
  summary text,
  format text,
  level text,
  modality text,
  modules_count integer,
  price_cents integer check (price_cents is null or price_cents >= 0),
  currency text not null default 'COP',
  start_date date,
  schedule_label text,
  duration_label text,
  hero_url text,
  hero_media_id uuid references shared.media_assets(id) on delete set null,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists programs_brand_status_idx
  on shared.programs (brand, is_published, sort_order);

drop trigger if exists programs_touch_updated_at on shared.programs;
create trigger programs_touch_updated_at
  before update on shared.programs
  for each row execute function shared.touch_updated_at();

create table if not exists shared.program_modules (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references shared.programs(id) on delete cascade,
  position integer not null,
  roman text,
  title text not null,
  summary text,
  focus text,
  activity text,
  goal text,
  safety_note text,
  created_at timestamptz not null default now(),
  unique (program_id, position)
);

create table if not exists shared.program_lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references shared.program_modules(id) on delete cascade,
  position integer not null,
  title text not null,
  content text,
  video_url text,
  duration_label text,
  is_free boolean not null default false,
  created_at timestamptz not null default now(),
  unique (module_id, position)
);

create table if not exists shared.program_faqs (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references shared.programs(id) on delete cascade,
  position integer not null default 0,
  question text not null,
  answer text not null,
  unique (program_id, position)
);

-- ============================================================
-- ASISTENTES
-- ============================================================

create table if not exists shared.assistant_settings (
  brand text primary key check (brand in ('gratitud', 'almas')),
  assistant_name text not null,
  enabled boolean not null default true,
  provider_order text[] not null default array['groq', 'gemini']::text[],
  model text,
  temperature numeric(3, 2) not null default 0.40
    check (temperature >= 0 and temperature <= 2),
  max_words integer not null default 130 check (max_words > 0),
  system_rules text,
  tools jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into shared.assistant_settings (brand, assistant_name)
values ('gratitud', 'Gracia'), ('almas', 'Alma')
on conflict (brand) do nothing;

create table if not exists shared.assistant_keys (
  provider text primary key check (provider in ('groq', 'gemini')),
  ciphertext text not null,
  iv text not null,
  tag text not null,
  hint text not null default '',
  updated_by text,
  updated_at timestamptz not null default now()
);

create table if not exists shared.assistant_conversations (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  brand text not null check (brand in ('gratitud', 'almas')),
  summary text,
  message_count integer not null default 0,
  started_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);

create index if not exists assistant_conversations_recent_idx
  on shared.assistant_conversations (last_message_at desc);

create table if not exists shared.assistant_messages (
  id bigserial primary key,
  conversation_id uuid not null references shared.assistant_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'model', 'tool', 'system')),
  content text not null,
  provider text,
  created_at timestamptz not null default now()
);

create index if not exists assistant_messages_conversation_idx
  on shared.assistant_messages (conversation_id, created_at);

create table if not exists shared.assistant_tool_calls (
  id bigserial primary key,
  conversation_id uuid not null references shared.assistant_conversations(id) on delete cascade,
  tool text not null,
  input jsonb not null default '{}'::jsonb,
  output jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ============================================================
-- PEDIDOS, LEADS Y AJUSTES
-- ============================================================

create table if not exists shared.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  brand text not null default 'gratitud' check (brand in ('gratitud', 'almas')),
  customer_name text,
  customer_phone text,
  city text,
  items jsonb not null default '[]'::jsonb,
  total_cents integer check (total_cents is null or total_cents >= 0),
  status text not null default 'draft'
    check (status in ('draft', 'sent', 'confirmed', 'cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_status_created_idx
  on shared.orders (status, created_at desc);

drop trigger if exists orders_touch_updated_at on shared.orders;
create trigger orders_touch_updated_at
  before update on shared.orders
  for each row execute function shared.touch_updated_at();

create table if not exists shared.leads (
  id uuid primary key default gen_random_uuid(),
  brand text not null check (brand in ('gratitud', 'almas')),
  name text,
  email text,
  phone text,
  consent boolean not null default false,
  source text,
  context jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_idx
  on shared.leads (created_at desc);

create table if not exists shared.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists shared.audit_log (
  id bigserial primary key,
  actor text,
  action text not null,
  entity text not null,
  entity_id text,
  diff jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_log_created_idx
  on shared.audit_log (created_at desc);
