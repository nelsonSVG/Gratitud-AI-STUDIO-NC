/**
 * Explicit opt-in seed. Run after migration 023 with database credentials in the environment:
 * npx tsx ops/seed-meditation-kit.ts
 * Existing catalog content, inventory and galleries are never overwritten.
 */
import type { PoolClient } from 'pg';
import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { database } from '../lib/db';
import { MEDITATION_KIT } from '../lib/data/shared';
import { ASSETS } from '../lib/links';

export async function seedMeditationKit(client: Pick<PoolClient, 'query'>) {
  try {
    await client.query('begin');
    await client.query(
      `insert into gratitud.products (slug,name,type,description,status)
       values ('meditation-kit',$1,'kit',$2,'published') on conflict (slug) do nothing`,
      [MEDITATION_KIT.name, MEDITATION_KIT.subtitle]);
    const { rows } = await client.query(
      `select id,type from gratitud.products where slug='meditation-kit' for update`);
    const product = rows[0];
    if (!product || (product.type && product.type !== 'kit')) throw new Error('Kit slug is already in use.');
    await client.query(
      `insert into gratitud.product_variants (product_id,name,price_cents,stock_units,status)
       select $1,$2,null,null,'published'
       where not exists (select 1 from gratitud.product_variants where product_id=$1)
       on conflict do nothing`, [product.id, MEDITATION_KIT.name]);
    await client.query(
      `insert into gratitud.kit_settings (product_id,content,allowed_coffee_ids,default_coffee_id)
       values ($1,$2::jsonb,'{}',null) on conflict (product_id) do nothing`,
      [product.id, JSON.stringify(MEDITATION_KIT)]);
    const gallery = await client.query('select media_id from gratitud.product_media where product_id=$1', [product.id]);
    if (!gallery.rows.length) {
      for (const [index, [key, url]] of Object.entries(ASSETS.kit).entries()) {
        await client.query(
          `insert into shared.media_assets (url,mime_type,alt,brand,kind)
           values ($1,'image/webp',$2,'gratitud','image') on conflict (url) do nothing`,
          [url, `${MEDITATION_KIT.name}: ${key}`]);
        await client.query(
          `insert into gratitud.product_media (product_id,media_id,sort_order)
           select $1,id,$3 from shared.media_assets where url=$2 on conflict do nothing`,
          [product.id, url, index]);
      }
    }
    await client.query('commit');
  } catch (error) {
    await client.query('rollback');
    throw error;
  }
}

async function main() {
  for (const file of ['.env.local', '.env.development.local']) {
    const path = join(process.cwd(), file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
      if (match && process.env[match[1]] === undefined) {
        process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
      }
    }
  }
  const pool = database();
  const client = await pool.connect();
  try { await seedMeditationKit(client); }
  finally { client.release(); await pool.end(); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().then(() => console.log('Meditation Kit seed completed.')).catch(() => {
    console.error('Meditation Kit seed failed. No credentials or database details logged.');
    process.exitCode = 1;
  });
}
