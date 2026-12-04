#!/usr/bin/env node
/**
 * Runner de migraciones del proyecto unificado.
 *
 * - Las migraciones históricas de `db/almas` se registran como aplicadas
 *   (baseline) porque ya existen en producción. No se vuelven a ejecutar.
 * - Las migraciones nuevas viven en `db/unified` y se aplican en orden.
 *
 * Uso:
 *   node ops/db-migrate.mjs
 *   node ops/db-migrate.mjs --dry
 *   node ops/db-migrate.mjs --no-baseline
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import pg from 'pg';

const { Client } = pg;
const root = process.cwd();
const dryRun = process.argv.includes('--dry');
const baseline = !process.argv.includes('--no-baseline');

function loadEnv(file) {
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
  console.error('No hay cadena de conexión. Define ALMAS_DATABASE_URL o DATABASE_URL.');
  process.exit(1);
}

function listMigrations(dir) {
  const full = join(root, dir);
  if (!existsSync(full)) return [];
  return readdirSync(full)
    .filter((name) => name.endsWith('.sql'))
    .sort()
    .map((name) => ({ dir, name, path: join(full, name), filename: `${dir}/${name}` }));
}

const legacyMigrations = listMigrations('db/almas');
const newMigrations = listMigrations('db/unified');
const migrations = [...legacyMigrations, ...newMigrations];

async function main() {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();

  const dbName = (() => {
    try {
      return new URL(connectionString).pathname.replace('/', '');
    } catch {
      return 'desconocida';
    }
  })();

  console.log(`Base: ${dbName}${dryRun ? ' (simulación)' : ''}`);

  await client.query(`
    create table if not exists public.schema_migrations (
      filename text primary key,
      applied_at timestamptz not null default now()
    )
  `);

  const appliedResult = await client.query('select filename from public.schema_migrations');
  const applied = new Set(appliedResult.rows.map((row) => row.filename));

  const legacyCheck = await client.query("select to_regclass('public.app_users') as table_name");
  const legacyExists = Boolean(legacyCheck.rows[0]?.table_name);

  if (baseline && legacyExists) {
    for (const migration of legacyMigrations) {
      if (applied.has(migration.filename)) continue;
      if (!dryRun) {
        await client.query(
          'insert into public.schema_migrations (filename) values ($1) on conflict do nothing',
          [migration.filename]
        );
      }
      applied.add(migration.filename);
      console.log(`baseline  ${basename(migration.filename)}`);
    }
  }

  let count = 0;
  for (const migration of migrations) {
    if (applied.has(migration.filename)) continue;
    count += 1;
    console.log(`aplicando ${migration.filename}`);
    if (dryRun) continue;

    const sql = readFileSync(migration.path, 'utf8');
    await client.query('begin');
    try {
      await client.query(sql);
      await client.query('insert into public.schema_migrations (filename) values ($1)', [
        migration.filename,
      ]);
      await client.query('commit');
    } catch (error) {
      await client.query('rollback');
      throw new Error(`Falló ${migration.filename}: ${error.message}`);
    }
  }

  if (count === 0) {
    console.log('Sin migraciones pendientes.');
  } else {
    console.log(`${count} migración(es) aplicada(s).`);
  }

  await client.end();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
