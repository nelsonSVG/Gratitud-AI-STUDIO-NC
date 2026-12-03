-- Ejecutar explícitamente en la base de datos elegida, primero en pruebas.
CREATE TABLE IF NOT EXISTS course_payment_attempts (
  reference text PRIMARY KEY,
  full_name text NOT NULL,
  email text NOT NULL,
  plan text NOT NULL CHECK (plan IN ('session','half','full')),
  amount_in_cents integer NOT NULL CHECK (amount_in_cents > 0),
  currency text NOT NULL DEFAULT 'COP',
  status text NOT NULL DEFAULT 'PENDING',
  wompi_transaction_id text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
