import {Pool} from 'pg';

let pool: Pool | undefined;
export function database() {
  if (!process.env.ALMAS_DATABASE_URL) throw new Error('DATABASE_URL no configurada');
  if (!pool) pool = new Pool({connectionString: process.env.ALMAS_DATABASE_URL, max: 2, connectionTimeoutMillis: 5000});
  return pool;
}
