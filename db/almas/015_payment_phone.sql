-- Teléfono de contacto para inscripciones con Wompi.
-- Se usa para contacto por WhatsApp y para precargar mensajes en el panel.
ALTER TABLE course_payment_attempts ADD COLUMN IF NOT EXISTS phone text;
