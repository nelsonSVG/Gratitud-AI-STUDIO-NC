-- Preparada para revisión, no ejecutar sin verificar el entorno.
CREATE TABLE IF NOT EXISTS manual_welcome_tokens (
  id bigserial PRIMARY KEY,
  manual_payment_id bigint NOT NULL REFERENCES manual_payments(id) ON DELETE CASCADE,
  token_hash char(64) NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  email_status text NOT NULL DEFAULT 'not_configured' CHECK (email_status IN ('not_configured', 'accepted', 'failed')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS manual_welcome_payment_idx ON manual_welcome_tokens (manual_payment_id);
