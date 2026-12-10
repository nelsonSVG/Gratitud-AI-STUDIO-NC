#!/usr/bin/env node
/**
 * Aplica un archivo SQL concreto sin ejecutar el runner completo.
 *
 * Sirve cuando hay migraciones pendientes de otros bloques y solo se quiere
 * aplicar un cambio puntual. Lee la conexión de los mismos archivos de entorno
 * que la aplicación y nunca imprime credenciales ni la cadena de conexión.
 *
 * Uso:
 *   node ops/apply-sql.mjs db/unified/031_catalog_prices.sql --dry
 *   node ops/apply-sql.mjs db/unified/031_catalog_prices.sql
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import pg from 'pg';

const { Client } = pg;
const root = process.cwd();
const dryRun = process.argv.includes('--dry');
const file = process.argv.slice(2).find(argument => !argument.startsWith('--'));

if (!file) {
  console.error('Indica el archivo SQL a aplicar.');
  process.exit(1);
}

function loadEnv(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
    if (!match) continue;
    const key = match[1];
    const value = match[2].replace(/^['"]|['"]$/g, '');
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnv(join(root, '.env.local'));
loadEnv(join(root, '.env.development.local'));

const sql = readFileSync(resolve(root, file), 'utf8');
if (dryRun) {
  console.log(`Archivo listo: ${file}. No se ejecutó nada.`);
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
  const result = await client.query(sql);
  await client.query('commit');
  const changed = Array.isArray(result) ? result.reduce((sum, part) => sum + (part.rowCount ?? 0), 0) : result.rowCount ?? 0;
  console.log(`Listo: ${file}. Filas afectadas: ${changed}.`);
} catch (error) {
  await client.query('rollback');
  console.error('No se aplicó el cambio.');
  console.error(error instanceof Error ? error.message : 'Error desconocido.');
  process.exitCode = 1;
} finally {
  await client.end();
}
