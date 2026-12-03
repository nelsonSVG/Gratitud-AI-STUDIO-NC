-- Preparada para revisión. No ejecutar sin elegir y verificar el entorno.
ALTER TABLE manual_payments ALTER COLUMN email DROP NOT NULL;
ALTER TABLE manual_payments ADD COLUMN IF NOT EXISTS phone text;
ALTER TABLE manual_payments ADD COLUMN IF NOT EXISTS verified_user_id bigint REFERENCES app_users(id) ON DELETE SET NULL;
