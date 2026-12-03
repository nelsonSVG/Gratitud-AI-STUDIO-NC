-- Usuarios del panel. Cada persona entra con correo y contraseña.
CREATE TABLE IF NOT EXISTS app_users (
  id bigserial PRIMARY KEY,
  email text NOT NULL,
  name text NOT NULL,
  role text NOT NULL DEFAULT 'viewer' CHECK (role IN ('owner','admin','editor','viewer')),
  password_hash text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_login_at timestamptz
);

CREATE UNIQUE INDEX IF NOT EXISTS app_users_email_idx ON app_users (lower(email));
CREATE INDEX IF NOT EXISTS app_users_created_idx ON app_users (created_at DESC);
