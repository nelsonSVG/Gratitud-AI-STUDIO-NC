-- Preparada para revisión, no ejecutar sin verificar el entorno.
ALTER TABLE manual_payments ADD COLUMN IF NOT EXISTS idempotency_key uuid;
ALTER TABLE manual_payments ADD COLUMN IF NOT EXISTS request_fingerprint text;
CREATE UNIQUE INDEX IF NOT EXISTS manual_payments_idempotency_key_unique ON manual_payments (idempotency_key);
