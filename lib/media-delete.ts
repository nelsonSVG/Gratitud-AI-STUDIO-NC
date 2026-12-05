import type { Pool } from 'pg';

type Dependencies = {
  session: () => Promise<{ role: string; username: string } | null>;
  pool: () => Pool;
  deleteBlob: (url: string) => Promise<void | boolean>;
};
type ForeignKey = {
  schema_name: string;
  table_name: string;
  source_columns: string[];
  target_columns: string[];
};
class LinkedMediaError extends Error {}
class MissingMediaError extends Error {}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const identifier = (name: string) => `"${name.replace(/"/g, '""')}"`;
const response = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'no-store' },
});

export function createMediaDeleteHandler(deps: Dependencies) {
  return async function deleteMedia(request: Request, id: string): Promise<Response> {
    let asset: { id: string; url: string; alt: string };
    try {
      const user = await deps.session();
      if (!user) return response({ error: 'No autorizado.' }, 401);
      if (!['owner', 'admin'].includes(user.role)) return response({ error: 'Sin permisos.' }, 403);
      if (!UUID.test(id)) return response({ error: 'Identificador no válido.' }, 400);
      const origin = request.headers.get('origin');
      if ((origin && origin !== new URL(request.url).origin) || request.headers.get('sec-fetch-site') === 'cross-site') {
        return response({ error: 'Origen no permitido.' }, 403);
      }
      const client = await deps.pool().connect();
      try {
        await client.query('begin');
        const found = await client.query<{ id: string; url: string; alt: string }>(
          'select id, url, alt from shared.media_assets where id = $1 for update', [id],
        );
        if (!found.rows[0]) throw new MissingMediaError();
        asset = found.rows[0];

        // Discover every FK, including cascade/set-null references and future tables.
        // The asset lock conflicts with FK key-share locks taken by new references.
        const references = await client.query<ForeignKey>(
          `select n.nspname as schema_name, c.relname as table_name,
             array_agg(source.attname::text order by keys.ordinality) as source_columns,
             array_agg(target.attname::text order by keys.ordinality) as target_columns
           from pg_constraint fk
           join pg_class c on c.oid = fk.conrelid
           join pg_namespace n on n.oid = c.relnamespace
           cross join lateral unnest(fk.conkey, fk.confkey) with ordinality
             as keys(source_num, target_num, ordinality)
           join pg_attribute source on source.attrelid = fk.conrelid and source.attnum = keys.source_num
           join pg_attribute target on target.attrelid = fk.confrelid and target.attnum = keys.target_num
           where fk.contype = 'f' and fk.confrelid = 'shared.media_assets'::regclass
           group by fk.oid, n.nspname, c.relname
           order by n.nspname, c.relname, fk.oid`,
        );
        for (const reference of references.rows) {
          const conditions = reference.source_columns.map((column, index) =>
            `r.${identifier(column)} = m.${identifier(reference.target_columns[index])}`);
          const linked = await client.query(
            `select 1 as linked from ${identifier(reference.schema_name)}.${identifier(reference.table_name)} r
             join shared.media_assets m on ${conditions.join(' and ')}
             where m.id = $1 limit 1`, [id],
          );
          if (linked.rows.length) throw new LinkedMediaError();
        }
        // These legacy URL fields are not protected by foreign keys.
        const urlReferences = await client.query(
          `select 1 as linked from shared.events where image_url = $1
           union all select 1 as linked from shared.programs where hero_url = $1
           limit 1`, [asset.url],
        );
        if (urlReferences.rows.length) throw new LinkedMediaError();
        await client.query('delete from shared.media_assets where id = $1', [id]);
        await client.query(
          `insert into shared.audit_log (actor, action, entity, entity_id, diff)
           values ($1,'media.delete','media_asset',$2,$3::jsonb)`,
          [user.username, id, JSON.stringify({ alt: asset.alt, url: asset.url })],
        );
        await client.query('commit');
      } catch (error) {
        await client.query('rollback');
        throw error;
      } finally {
        client.release();
      }
    } catch (error) {
      if (error instanceof MissingMediaError) return response({ error: 'Medio no encontrado.' }, 404);
      if (error instanceof LinkedMediaError || (error as { code?: string })?.code === '23503') {
        return response({ error: 'El medio está en uso. Retira sus referencias antes de eliminarlo.' }, 409);
      }
      return response({ error: 'No se pudo eliminar el medio.' }, 500);
    }
    // An external Blob operation cannot join the SQL transaction. Prefer an orphan
    // to a dangling reference, and never expose storage errors or credentials.
    try {
      const deleted = await deps.deleteBlob(asset.url);
      return response({ deleted: true, blob_deleted: deleted !== false });
    } catch {
      return response({ deleted: true, blob_deleted: false });
    }
  };
}
