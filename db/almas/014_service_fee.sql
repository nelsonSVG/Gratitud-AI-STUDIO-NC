-- Preparada para revisión, no ejecutar sin verificar el entorno.
-- Cargo de servicio y procesamiento para checkout Wompi (aprobación pendiente de Felipe).
ALTER TABLE course_settings ADD COLUMN IF NOT EXISTS service_fee_cop integer NOT NULL DEFAULT 1000 CHECK (service_fee_cop >= 0 AND service_fee_cop <= 1000000);
ALTER TABLE course_payment_attempts ADD COLUMN IF NOT EXISTS base_price_in_cents bigint;
ALTER TABLE course_payment_attempts ADD COLUMN IF NOT EXISTS service_fee_in_cents bigint;
ALTER TABLE course_payment_attempts ADD COLUMN IF NOT EXISTS tariff_version text;
