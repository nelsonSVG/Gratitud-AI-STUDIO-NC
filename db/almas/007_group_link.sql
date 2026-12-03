-- Enlace del grupo privado (WhatsApp) mostrado tras un pago aprobado.
-- Ejecutar explícitamente en la base de datos elegida, primero en pruebas.
ALTER TABLE course_settings ADD COLUMN IF NOT EXISTS whatsapp_group_url text NOT NULL DEFAULT '';
