/**
 * Seed inicial del proyecto unificado.
 * Copia a la base los datos que hoy viven en archivos estáticos.
 * Es idempotente: no sobrescribe registros existentes.
 *
 * Uso: npx tsx ops/seed-foundation.ts
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import pg from 'pg';
import { INITIAL_COFFEES } from '../lib/data/coffees';
import { MAGIA_I_TRAINING, SHARED_EVENTS } from '../lib/data/shared';
import { labelConfigFromCoffee } from '../lib/label-svg';

const { Client } = pg;
const root = process.cwd();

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

function parsePriceCents(label: string): number | null {
  const match = label.match(/\$\s*([\d.]+)/);
  if (!match) return null;
  const value = Number(match[1].replace(/\./g, ''));
  return Number.isFinite(value) ? value * 100 : null;
}

function inventoryStatus(value: string): 'disponible' | 'agotado' | 'pendiente' {
  if (value === 'disponible' || value === 'edicion_limitada') return 'disponible';
  if (value === 'agotado') return 'agotado';
  return 'pendiente';
}

const EVENT_STARTS: Record<string, string> = {
  'ritual-solsticio-invierno': '2026-12-21T19:30:00-05:00',
  'inauguracion-armonia': '2026-12-19T19:30:00-05:00',
};

async function main() {
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();

  let coffeesInserted = 0;
  let labelsInserted = 0;
  let eventsInserted = 0;
  let modulesInserted = 0;

  for (const [index, coffee] of INITIAL_COFFEES.entries()) {
    const inserted = await client.query(
      `insert into gratitud.coffees
        (slug, commercial_name, variety, process, edition, presentation, tasting_notes,
         region, country, price_cents, stock_units, inventory_status, recommended_bag,
         template_style, is_published, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,true,$15)
       on conflict (slug) do nothing
       returning id`,
      [
        coffee.id,
        coffee.commercialName,
        coffee.variety,
        coffee.process,
        coffee.edition ?? null,
        coffee.presentation,
        coffee.tastingNotes,
        coffee.region ?? null,
        coffee.country ?? null,
        parsePriceCents(coffee.priceLabel),
        coffee.stockUnits,
        inventoryStatus(coffee.inventoryStatus),
        coffee.recommendedBag,
        coffee.templateStyle,
        index,
      ]
    );

    if (inserted.rowCount) coffeesInserted += 1;

    const coffeeRow = await client.query<{ id: string }>(
      'select id from gratitud.coffees where slug = $1',
      [coffee.id]
    );
    const coffeeId = coffeeRow.rows[0]?.id;
    if (!coffeeId) continue;

    const label = await client.query(
      `insert into gratitud.coffee_labels (coffee_id, template_style, config)
       values ($1,$2,$3::jsonb)
       on conflict (coffee_id) do nothing`,
      [coffeeId, coffee.templateStyle, JSON.stringify(labelConfigFromCoffee(coffee, 'es'))]
    );
    if (label.rowCount) labelsInserted += 1;
  }

  for (const event of SHARED_EVENTS) {
    const inserted = await client.query(
      `insert into shared.events
        (slug, brand, title, subtitle, description, starts_at, time_label, organizer_label,
         venue_label, venue_status, price_label, capacity_label, status, image_url, image_fit,
         year_status, cta_label, whatsapp_context, is_published)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,true)
       on conflict (slug) do nothing`,
      [
        event.id,
        event.organizerBrand,
        event.title,
        event.subtitle,
        event.description,
        EVENT_STARTS[event.id] ?? null,
        event.dateTimeLabel,
        event.organizerLabel,
        event.venueLabel,
        event.venueStatus,
        event.priceLabel,
        event.capacityLabel,
        event.status,
        event.imagePath ?? null,
        event.imageFit ?? 'cover',
        event.yearStatus,
        event.ctaLabel,
        event.whatsappContext,
      ]
    );
    if (inserted.rowCount) eventsInserted += 1;
  }

  const programInserted = await client.query(
    `insert into shared.programs
      (slug, brand, title, subtitle, summary, format, level, modality, modules_count,
       price_cents, currency, start_date, schedule_label, duration_label, status, is_published, sort_order)
     values ($1,'almas',$2,$3,$4,$5,'Principiante','Online en vivo',$6,null,'COP','2026-11-23',$7,$8,'published',true,0)
     on conflict (slug) do nothing
     returning id`,
    [
      MAGIA_I_TRAINING.id,
      MAGIA_I_TRAINING.title,
      MAGIA_I_TRAINING.subtitle,
      MAGIA_I_TRAINING.summary,
      MAGIA_I_TRAINING.format,
      MAGIA_I_TRAINING.modulesCount,
      '8 semanas · 1 sesión semanal · 1 h 30 min a 2 h',
      '8 semanas (2 meses aprox.)',
    ]
  );

  const programRow = await client.query<{ id: string }>(
    'select id from shared.programs where slug = $1',
    [MAGIA_I_TRAINING.id]
  );
  const programId = programRow.rows[0]?.id;

  if (programId) {
    const modules = MAGIA_I_TRAINING.moduleDetails ?? [];
    for (const [index, module] of modules.entries()) {
      const inserted = await client.query(
        `insert into shared.program_modules
          (program_id, position, roman, title, summary, focus)
         values ($1,$2,$3,$4,$5,$6)
         on conflict (program_id, position) do nothing`,
        [
          programId,
          index + 1,
          module.number.replace(/^Módulo\s+/i, ''),
          module.title,
          module.summary,
          module.focus,
        ]
      );
      if (inserted.rowCount) modulesInserted += 1;
    }
  }

  const counts = await client.query<{
    coffees: string;
    labels: string;
    events: string;
    programs: string;
    modules: string;
  }>(`select
      (select count(*) from gratitud.coffees) as coffees,
      (select count(*) from gratitud.coffee_labels) as labels,
      (select count(*) from shared.events) as events,
      (select count(*) from shared.programs) as programs,
      (select count(*) from shared.program_modules) as modules`);

  console.log('Seed completado.');
  console.log(`  cafés nuevos: ${coffeesInserted}, etiquetas nuevas: ${labelsInserted}`);
  console.log(`  eventos nuevos: ${eventsInserted}, módulos nuevos: ${modulesInserted}`);
  console.log('Totales:', counts.rows[0]);

  await client.end();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
