-- Marca de envío del correo de bienvenida para no duplicarlo en eventos repetidos.
ALTER TABLE course_payment_attempts ADD COLUMN IF NOT EXISTS email_sent_at timestamptz;
