import { database } from '@/lib/db';

/**
 * Motor de funnels versionado.
 *
 * - Un funnel tiene versiones inmutables.
 * - Solo una versión puede estar publicada a la vez.
 * - El sitio público lee la publicada; el panel crea borradores y publica.
 *
 * El `config` es un JSON validado aquí, no en la base, para poder evolucionar
 * las reglas sin migrar la tabla.
 */

export type FunnelConfig = {
  limits: { maxQuantity: number; maxExtrasPerCoffee: number };
  extras: { enabled: boolean; excludedSlugs: string[] };
  upsell: { enabled: boolean; slug: string | null };
  downsell: { enabled: boolean; slug: string | null };
};

export type FunnelVersion = {
  version: number;
  status: 'draft' | 'published' | 'archived';
  config: FunnelConfig;
  createdBy: string | null;
  createdAt: string;
  publishedAt: string | null;
};

const DEFAULT_CONFIG: FunnelConfig = {
  limits: { maxQuantity: 10, maxExtrasPerCoffee: 10 },
  extras: { enabled: true, excludedSlugs: [] },
  upsell: { enabled: true, slug: null },
  downsell: { enabled: true, slug: null },
};

function text(value: unknown, fallback: string | null, max = 120): string | null {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : fallback;
}

function integer(value: unknown, fallback: number, min: number, max: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, Math.round(parsed)));
}

export function normalizeConfig(value: unknown): FunnelConfig {
  const input = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const limits = (input.limits && typeof input.limits === 'object' ? input.limits : {}) as Record<string, unknown>;
  const extras = (input.extras && typeof input.extras === 'object' ? input.extras : {}) as Record<string, unknown>;
  const upsell = (input.upsell && typeof input.upsell === 'object' ? input.upsell : {}) as Record<string, unknown>;
  const downsell = (input.downsell && typeof input.downsell === 'object' ? input.downsell : {}) as Record<string, unknown>;

  const excluded = Array.isArray(extras.excludedSlugs)
    ? extras.excludedSlugs.flatMap(entry => (typeof entry === 'string' ? [entry.trim().slice(0, 120)] : [])).filter(Boolean).slice(0, 50)
    : [];

  return {
    limits: {
      maxQuantity: integer(limits.maxQuantity, DEFAULT_CONFIG.limits.maxQuantity, 1, 50),
      maxExtrasPerCoffee: integer(limits.maxExtrasPerCoffee, DEFAULT_CONFIG.limits.maxExtrasPerCoffee, 0, 50),
    },
    extras: {
      enabled: extras.enabled !== false,
      excludedSlugs: excluded,
    },
    upsell: {
      enabled: upsell.enabled !== false,
      slug: text(upsell.slug, null),
    },
    downsell: {
      enabled: downsell.enabled !== false,
      slug: text(downsell.slug, null),
    },
  };
}

export const FUNNEL_DEFAULT_CONFIG = DEFAULT_CONFIG;

type Row = {
  version: number;
  status: FunnelVersion['status'];
  config: unknown;
  created_by: string | null;
  created_at: string;
  published_at: string | null;
};

function mapRow(row: Row): FunnelVersion {
  return {
    version: row.version,
    status: row.status,
    config: normalizeConfig(row.config),
    createdBy: row.created_by,
    createdAt: row.created_at,
    publishedAt: row.published_at,
  };
}

export async function getActiveConfig(slug: string): Promise<FunnelConfig | null> {
  try {
    const { rows } = await database().query<Row>(
      `select v.version, v.status, v.config, v.created_by, v.created_at, v.published_at
         from gratitud.funnel_versions v
         join gratitud.funnels f on f.id = v.funnel_id
        where f.slug = $1 and v.status = 'published'
        limit 1`,
      [slug],
    );
    return rows[0] ? mapRow(rows[0]).config : null;
  } catch {
    return null;
  }
}

export async function listVersions(slug: string): Promise<FunnelVersion[]> {
  const { rows } = await database().query<Row>(
    `select v.version, v.status, v.config, v.created_by, v.created_at, v.published_at
       from gratitud.funnel_versions v
       join gratitud.funnels f on f.id = v.funnel_id
      where f.slug = $1
      order by v.version desc
      limit 50`,
    [slug],
  );
  return rows.map(mapRow);
}

export async function publishVersion(slug: string, version: number, actor: string): Promise<boolean> {
  const client = await database().connect();
  try {
    await client.query('begin');
    const found = await client.query<{ id: string; funnel_id: string; status: string }>(
      `select v.id, v.funnel_id, v.status
         from gratitud.funnel_versions v
         join gratitud.funnels f on f.id = v.funnel_id
        where f.slug = $1 and v.version = $2
        for update`,
      [slug, version],
    );
    const target = found.rows[0];
    if (!target) {
      await client.query('rollback');
      return false;
    }
    await client.query(
      `update gratitud.funnel_versions set status = 'archived' where funnel_id = $1 and status = 'published'`,
      [target.funnel_id],
    );
    await client.query(
      `update gratitud.funnel_versions set status = 'published', published_at = now() where id = $1`,
      [target.id],
    );
    await client.query(
      `insert into shared.audit_log (actor, action, entity, entity_id, diff)
       values ($1, 'funnel.publish', 'funnel', $2, $3::jsonb)`,
      [actor, target.id, JSON.stringify({ slug, version })],
    );
    await client.query('commit');
    return true;
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    client.release();
  }
}

export async function saveDraft(slug: string, config: unknown, actor: string): Promise<FunnelVersion | null> {
  const normalized = normalizeConfig(config);
  const client = await database().connect();
  try {
    await client.query('begin');
    const funnel = await client.query<{ id: string }>('select id from gratitud.funnels where slug = $1 for update', [slug]);
    const funnelId = funnel.rows[0]?.id;
    if (!funnelId) {
      await client.query('rollback');
      return null;
    }
    const next = await client.query<{ version: number }>(
      'select coalesce(max(version), 0) + 1 as version from gratitud.funnel_versions where funnel_id = $1',
      [funnelId],
    );
    const version = next.rows[0].version;
    await client.query(
      `insert into gratitud.funnel_versions (funnel_id, version, status, config, created_by)
       values ($1, $2, 'draft', $3::jsonb, $4)`,
      [funnelId, version, JSON.stringify(normalized), actor],
    );
    await client.query(
      `insert into shared.audit_log (actor, action, entity, entity_id, diff)
       values ($1, 'funnel.draft', 'funnel', $2, $3::jsonb)`,
      [actor, funnelId, JSON.stringify({ slug, version })],
    );
    await client.query('commit');
    return {
      version,
      status: 'draft',
      config: normalized,
      createdBy: actor,
      createdAt: new Date().toISOString(),
      publishedAt: null,
    };
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    client.release();
  }
}
