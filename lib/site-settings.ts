import { database } from './db';
import {
  DEFAULT_HEADER_CTA,
  readHeaderCtaSafely,
  sanitizeHeaderCta,
  type HeaderCta,
} from './header-cta';

/**
 * Persistencia del botón del encabezado en shared.site_settings.
 * Solo servidor: este archivo importa la base de datos.
 * Los tipos, valores y validación viven en `lib/header-cta.ts` para que el
 * panel pueda usarlos sin arrastrar `pg` al navegador.
 */

export type { HeaderCta } from './header-cta';
export {
  DEFAULT_HEADER_CTA,
  HEADER_CTA_PRESETS,
  HeaderCtaValidationError,
  sanitizeHeaderCta,
} from './header-cta';

const KEY = 'header_cta';

export async function getHeaderCta(): Promise<HeaderCta> {
  try {
    const { rows } = await database().query<{ value: unknown }>(
      'select value from shared.site_settings where key = $1',
      [KEY],
    );
    return rows[0] ? readHeaderCtaSafely(rows[0].value) : DEFAULT_HEADER_CTA;
  } catch {
    return DEFAULT_HEADER_CTA;
  }
}

export async function saveHeaderCta(input: unknown, actor: string): Promise<HeaderCta> {
  const next = sanitizeHeaderCta(input);
  const client = await database().connect();
  try {
    await client.query('begin');
    await client.query(
      `insert into shared.site_settings (key, value)
       values ($1, $2::jsonb)
       on conflict (key) do update set value = excluded.value, updated_at = now()`,
      [KEY, JSON.stringify(next)],
    );
    await client.query(
      `insert into shared.audit_log (actor, action, entity, entity_id, diff)
       values ($1, 'update', 'site_settings', $2, $3::jsonb)`,
      [actor, KEY, JSON.stringify({ after: next })],
    );
    await client.query('commit');
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    client.release();
  }
  return next;
}
