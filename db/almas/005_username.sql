-- Login por usuario en lugar de correo.
ALTER TABLE app_users ADD COLUMN IF NOT EXISTS username text;
UPDATE app_users SET username = lower(split_part(email, '@', 1)) WHERE username IS NULL;
ALTER TABLE app_users ALTER COLUMN username SET NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS app_users_username_idx ON app_users (lower(username));
