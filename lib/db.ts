import { Pool } from 'pg';

let pool: Pool | undefined;

/**
 * Conexión única del proyecto. Gratitud y Almas comparten la misma base Neon.
 * `UNIFIED_DATABASE_URL` permite apuntar a otra instancia sin tocar código.
 * `ALMAS_DATABASE_URL` se conserva por compatibilidad con las migraciones y
 * variables ya desplegadas; `DATABASE_URL` queda como último respaldo.
 */
export function database(): Pool {
  const connectionString =
    process.env.UNIFIED_DATABASE_URL ??
    process.env.ALMAS_DATABASE_URL ??
    process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error('Base de datos no configurada');
  }

  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 3,
      connectionTimeoutMillis: 5000,
    });
  }

  return pool;
}
