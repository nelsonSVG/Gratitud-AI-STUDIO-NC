-- 027 · Sesiones y disponibilidad de citas de Almas en Gratitud.
-- Aditivo e idempotente. No crea reservas ni escribe calendarios externos.
-- La disponibilidad es orientativa y se confirma por WhatsApp.
-- Preparada, no ejecutada.

-- ============================================================
-- SERVICIOS DE SESIÓN
-- ============================================================

create table if not exists shared.session_offerings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  duration_min integer not null check (duration_min between 15 and 480),
  price_cents integer check (price_cents is null or price_cents >= 0),
  modality text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  external_booking_url text check (
    external_booking_url is null
    or external_booking_url ~ '^https://(www\.)?(cal\.com|calendly\.com)/'
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists session_offerings_published_order_idx
  on shared.session_offerings (is_published, sort_order);

drop trigger if exists session_offerings_touch_updated_at on shared.session_offerings;
create trigger session_offerings_touch_updated_at
  before update on shared.session_offerings
  for each row execute function shared.touch_updated_at();

comment on table shared.session_offerings is
  'Servicios de sesión propios. Solo los publicados aparecen en la disponibilidad pública. No hay cobro ni reserva automática.';
comment on column shared.session_offerings.external_booking_url is
  'Enlace externo opcional de Cal.com o Calendly. Se abre fuera del sitio; no crea citas desde el panel.';

-- ============================================================
-- VENTANAS SEMANALES (America/Bogota)
-- ============================================================

create table if not exists shared.availability_windows (
  id uuid primary key default gen_random_uuid(),
  weekday smallint not null check (weekday between 1 and 7),
  start_minute smallint not null check (start_minute between 0 and 1439),
  end_minute smallint not null check (end_minute between 1 and 1440),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_minute > start_minute),
  unique (weekday, start_minute, end_minute)
);

create index if not exists availability_windows_weekday_idx
  on shared.availability_windows (weekday, start_minute);

drop trigger if exists availability_windows_touch_updated_at on shared.availability_windows;
create trigger availability_windows_touch_updated_at
  before update on shared.availability_windows
  for each row execute function shared.touch_updated_at();

comment on table shared.availability_windows is
  'Ventanas semanales en hora local de America/Bogota. El día 1 es lunes y el 7 domingo.';

-- ============================================================
-- EXCEPCIONES Y FECHAS BLOQUEADAS
-- ============================================================

create table if not exists shared.availability_blocks (
  id uuid primary key default gen_random_uuid(),
  starts_on date not null,
  ends_on date not null,
  note text not null default '',
  created_at timestamptz not null default now(),
  check (ends_on >= starts_on)
);

create index if not exists availability_blocks_range_idx
  on shared.availability_blocks (starts_on, ends_on);

comment on table shared.availability_blocks is
  'Fechas bloqueadas por viaje, descanso u otra excepción. El rango es inclusivo.';

-- ============================================================
-- SOLICITUDES DE CITA (NUNCA CONFIRMADAS)
-- ============================================================

create table if not exists shared.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references shared.session_offerings(id) on delete restrict,
  customer_name text not null,
  customer_email text not null default '',
  customer_phone text not null,
  notes text not null default '',
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'requested' check (status in ('requested', 'cancelled')),
  consent boolean not null check (consent),
  consent_at timestamptz,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  check (length(trim(customer_name)) between 2 and 120),
  check (length(trim(customer_phone)) between 7 and 25)
);

create index if not exists appointment_requests_created_idx
  on shared.appointment_requests (created_at desc);

create index if not exists appointment_requests_status_start_idx
  on shared.appointment_requests (status, starts_at);

create index if not exists appointment_requests_service_idx
  on shared.appointment_requests (service_id, starts_at);

comment on table shared.appointment_requests is
  'Solicitudes con consentimiento explícito. El estado solo puede ser requested o cancelled: no existe confirmed en este sistema. La confirmación ocurre por WhatsApp fuera del panel.';
comment on column shared.appointment_requests.status is
  'Solicitud recibida, nunca cita confirmada. Sin estado confirmed por diseño.';
