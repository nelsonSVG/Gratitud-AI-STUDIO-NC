-- Panel de administración, leads y configuración del curso.
-- Ejecutar explícitamente sobre la base de pruebas y luego en producción.

CREATE TABLE IF NOT EXISTS course_settings (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  session_price integer NOT NULL DEFAULT 44000 CHECK (session_price >= 0),
  half_price integer NOT NULL DEFAULT 176000 CHECK (half_price >= 0),
  full_price integer NOT NULL DEFAULT 352000 CHECK (full_price >= 0),
  start_date date NOT NULL DEFAULT '2026-11-23',
  time_label text NOT NULL DEFAULT '7:30 p. m.',
  whatsapp text NOT NULL DEFAULT '+57 318 479 6097',
  bre_b_key text NOT NULL DEFAULT '@almasengratitud',
  wompi_enabled boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO course_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS leads_arcano (
  id bigserial PRIMARY KEY,
  full_name text,
  email text NOT NULL,
  phone text,
  arcano_number integer NOT NULL,
  arcano_name text NOT NULL,
  source text,
  consent_marketing boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS leads_arcano_email_arcano_idx ON leads_arcano (lower(email), arcano_number);
CREATE INDEX IF NOT EXISTS leads_arcano_created_idx ON leads_arcano (created_at DESC);

CREATE TABLE IF NOT EXISTS manual_payments (
  id bigserial PRIMARY KEY,
  full_name text NOT NULL,
  email text NOT NULL,
  plan text NOT NULL CHECK (plan IN ('session','half','full')),
  amount_in_cents integer NOT NULL CHECK (amount_in_cents > 0),
  method text NOT NULL DEFAULT 'BRE_B',
  reference text,
  status text NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING','APPROVED','DECLINED','VOIDED')),
  verified_by text,
  verified_at timestamptz,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS manual_payments_created_idx ON manual_payments (created_at DESC);

CREATE TABLE IF NOT EXISTS analytics_events (
  id bigserial PRIMARY KEY,
  kind text NOT NULL,
  path text,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  reference text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS analytics_events_kind_idx ON analytics_events (kind, created_at DESC);

-- Métricas rápidas del embudo.
CREATE OR REPLACE VIEW admin_metrics AS
SELECT
  (SELECT count(*) FROM analytics_events WHERE kind = 'page_view') AS page_views,
  (SELECT count(*) FROM course_payment_attempts) AS checkout_started,
  (SELECT count(*) FROM course_payment_attempts WHERE status = 'APPROVED') AS payments_approved,
  (SELECT count(*) FROM course_payment_attempts WHERE status = 'DECLINED') AS payments_declined,
  (SELECT coalesce(sum(amount_in_cents), 0) FROM course_payment_attempts WHERE status = 'APPROVED') AS revenue_in_cents,
  (SELECT count(*) FROM leads_arcano) AS arcano_leads;
