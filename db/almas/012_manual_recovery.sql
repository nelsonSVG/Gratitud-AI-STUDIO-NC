-- Preparada para revisión, no ejecutar sin verificar el entorno.
CREATE TABLE IF NOT EXISTS manual_welcome_recoveries (
  id bigserial PRIMARY KEY,
  idempotency_key uuid NOT NULL UNIQUE,
  manual_payment_id bigint NOT NULL REFERENCES manual_payments(id),
  actor_user_id bigint NOT NULL REFERENCES app_users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);
