-- Preparada para revisión, no ejecutar sin verificar el entorno.
-- Envíos de prueba de bienvenida: aislados de ventas, pagos y métricas reales.
CREATE TABLE IF NOT EXISTS manual_test_welcome (
  id bigserial PRIMARY KEY,
  created_by bigint REFERENCES app_users(id) ON DELETE SET NULL,
  recipient_email text NOT NULL,
  recipient_name text NOT NULL DEFAULT 'Prueba',
  plan text NOT NULL DEFAULT 'session' CHECK (plan IN ('session', 'half', 'full')),
  include_group boolean NOT NULL DEFAULT false,
  idempotency_key uuid NOT NULL UNIQUE,
  token_hash char(64) NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  email_status text NOT NULL DEFAULT 'not_configured' CHECK (email_status IN ('not_configured', 'accepted', 'failed', 'status_not_saved')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS manual_test_welcome_user_idx ON manual_test_welcome (created_by, created_at DESC);
