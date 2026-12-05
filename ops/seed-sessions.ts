/**
 * Seed de servicios de sesión desde ALMAS_SERVICES.
 * Es idempotente: no sobrescribe filas existentes ni publica servicios.
 *
 * Uso:
 *   npx tsx ops/seed-sessions.ts
 *   npx tsx ops/seed-sessions.ts --dry
 *
 * No crea ventanas de disponibilidad, bloqueos ni solicitudes.
 * Las duraciones son un valor de trabajo (60 min) y quedan en borrador hasta
 * que el propietario confirme precio, duración y modalidad en el panel.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import pg from 'pg';
import { ALMAS_SERVICES } from '../lib/data/shared';

const { Client } = pg;
const root = process.cwd();
const dryRun = process.argv.includes('--dry');

function loadEnv(file: string) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
    if (!match) continue;
    const key = match[1];
    const value = match[2].replace(/^['"]|['"]$/g, '');
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnv(join(root, '.env.local'));
loadEnv(join(root, '.env.development.local'));

const connectionString =
  process.env.UNIFIED_DATABASE_URL ??
  process.env.ALMAS_DATABASE_URL ??
  process.env.DATABASE_URL;

if (!connectionString) {
  console.error('No hay cadena de conexión.');
  process.exit(1);
}

async function main() {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();

  let inserted = 0;
  let existing = 0;

  for (const [index, service] of ALMAS_SERVICES.entries()) {
    const values = [
      service.id,
      service.name,
      service.shortDescription,
      60,
      null,
      service.modalityNote,
      false,
      index + 1,
      null,
    ];
    if (dryRun) {
      console.log(`simulación  ${service.id}  ${service.name}`);
      continue;
    }
    const result = await client.query(
      `insert into shared.session_offerings
        (slug, name, description, duration_min, price_cents, modality, is_published, sort_order, external_booking_url)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       on conflict (slug) do nothing
       returning id`,
      values,
    );
    if (result.rowCount) {
      inserted += 1;
      console.log(`insertado  ${service.id}`);
    } else {
      existing += 1;
      console.log(`existente  ${service.id}`);
    }
  }

  console.log(`Servicios nuevos: ${inserted}. Conservados: ${existing}. Total: ${ALMAS_SERVICES.length}.`);
  if (!dryRun) {
    console.log('Todos quedan en borrador. Publica solo cuando duración, precio y modalidad estén confirmados.');
  }
  await client.end();
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : 'Falló el seed de sesiones.');
  process.exit(1);
});
