#!/usr/bin/env node
/**
 * Aplica solo la migración de visibilidad del catálogo.
 *
 * Existe para no ejecutar el runner completo cuando hay migraciones pendientes
 * de otros bloques. Lee la conexión de los mismos archivos de entorno que la
 * aplicación y no imprime credenciales ni cadenas de conexión.
 *
 * Uso:
 *   node ops/catalog-visibility.mjs --dry   (solo muestra la sentencia)
 *   node ops/catalog-visibility.mjs
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import pg from 'pg';

const { Client } = pg;
const root = process.cwd();
const dryRun = process.argv.includes('--dry');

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

const sql = readFileSync(join(root, 'db/unified/030_catalog_visibility.sql'), 'utf8');

if (dryRun) {
  console.log('Sentencia preparada. No se ejecutó nada.');
  process.exit(0);
}

const connectionString =
  process.env.UNIFIED_DATABASE_URL ??
  process.env.ALMAS_DATABASE_URL ??
  process.env.DATABASE_URL;

if (!connectionString) {
  console.error('Falta la cadena de conexión. No se ejecutó nada.');
  process.exit(1);
}

const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
await client.connect();
try {
  await client.query('begin');
  await client.query(sql);
  const { rows } = await client.query(
    `select count(*)::int as total from gratitud.products where status = 'archived'`,
  );
  await client.query('commit');
  console.log(`Listo. Productos apagados en el catálogo: ${rows[0]?.total ?? 0}.`);
} catch (error) {
  await client.query('rollback');
  console.error('No se aplicó el cambio. Revisa el error y vuelve a intentar.');
  console.error(error instanceof Error ? error.message : 'Error desconocido.');
  process.exitCode = 1;
} finally {
  await client.end();
}
