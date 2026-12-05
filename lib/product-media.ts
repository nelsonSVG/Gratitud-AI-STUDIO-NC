import type { Pool, PoolClient } from 'pg';
import { database } from './db';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export class ProductMediaValidationError extends Error {}
export class ProductMediaNotFoundError extends Error {}
export type ProductMedia = {
  id: string;
  url: string;
  alt: string;
  mime_type: string;
  bytes: number | null;
  width: number | null;
  height: number | null;
  sort_order: number;
};
function validateId(id: string) {
  if (!UUID.test(id)) throw new ProductMediaValidationError('Identificador no válido.');
}

export function parseProductMediaInput(input: unknown): string[] {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ProductMediaValidationError('Galería no válida.');
  }
  const value = input as Record<string, unknown>;
  if (Object.keys(value).length !== 1 || !Object.prototype.hasOwnProperty.call(value, 'media_ids') ||
    !Array.isArray(value.media_ids) || value.media_ids.length > 20) {
    throw new ProductMediaValidationError('La galería admite hasta 20 imágenes.');
  }
  const ids = value.media_ids.map(id => {
    if (typeof id !== 'string') throw new ProductMediaValidationError('Identificador no válido.');
    validateId(id);
    return id.toLowerCase();
  });
  if (new Set(ids).size !== ids.length) throw new ProductMediaValidationError('No repitas imágenes.');
  return ids;
}

async function readMedia(connection: Pick<PoolClient, 'query'> | Pick<Pool, 'query'>, productId: string): Promise<ProductMedia[]> {
  const { rows } = await connection.query<ProductMedia>(
    `select m.id, m.url, m.alt, m.mime_type, m.bytes, m.width, m.height, pm.sort_order
     from gratitud.product_media pm
     join shared.media_assets m on m.id = pm.media_id
     where pm.product_id = $1 order by pm.sort_order, m.id`, [productId],
  );
  return rows;
}

export function createProductMediaRepository(pool: Pool) {
  return {
    async list(productId: string): Promise<ProductMedia[]> {
      validateId(productId);
      const product = await pool.query('select id from gratitud.products where id = $1', [productId]);
      if (!product.rows[0]) throw new ProductMediaNotFoundError('Producto no encontrado.');
      return readMedia(pool, productId);
    },
    async set(productId: string, input: unknown, actor: string): Promise<ProductMedia[]> {
      validateId(productId);
      const ids = parseProductMediaInput(input);
      if (!actor.trim()) throw new ProductMediaValidationError('Actor requerido.');
      const client = await pool.connect();
      try {
        await client.query('begin');
        const product = await client.query('select id from gratitud.products where id = $1 for update', [productId]);
        if (!product.rows[0]) throw new ProductMediaNotFoundError('Producto no encontrado.');
        if (ids.length) {
          // Keep references alive while replacing the gallery.
          const media = await client.query<{ id: string }>(
            'select id from shared.media_assets where id = any($1::uuid[]) for key share', [ids],
          );
          if (media.rows.length !== ids.length) throw new ProductMediaValidationError('Una imagen no existe.');
        }
        const previous = await readMedia(client, productId);
        await client.query('delete from gratitud.product_media where product_id = $1', [productId]);
        if (ids.length) {
          await client.query(
            `insert into gratitud.product_media (product_id, media_id, sort_order)
             select $1::uuid, media_id, (ordinal - 1)::integer
             from unnest($2::uuid[]) with ordinality as gallery(media_id, ordinal)`,
            [productId, ids],
          );
        }
        await client.query(
          `insert into shared.audit_log (actor, action, entity, entity_id, diff)
           values ($1,'product.media.set','product',$2,$3::jsonb)`,
          [actor, productId, JSON.stringify({ before: previous.map(media => media.id), after: ids })],
        );
        const media = await readMedia(client, productId);
        await client.query('commit');
        return media;
      } catch (error) {
        await client.query('rollback');
        throw error;
      } finally {
        client.release();
      }
    },
  };
}

export function listProductMedia(productId: string): Promise<ProductMedia[]> {
  return createProductMediaRepository(database()).list(productId);
}

export function setProductMedia(productId: string, mediaIds: string[], actor: string): Promise<ProductMedia[]> {
  return createProductMediaRepository(database()).set(productId, { media_ids: mediaIds }, actor);
}

type Dependencies = {
  session: () => Promise<{ username: string; role: string } | null>;
  list: (productId: string) => Promise<unknown[]>;
  set: (productId: string, mediaIds: string[], actor: string) => Promise<unknown[]>;
};
const json = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'no-store' },
});

export function createProductMediaHandlers(deps: Dependencies) {
  async function run(productId: string, request?: Request) {
    try {
      const user = await deps.session();
      if (!user) return json({ error: 'No autorizado.' }, 401);
      const roles = request ? ['owner', 'admin'] : ['owner', 'admin', 'editor', 'docente', 'viewer'];
      if (!roles.includes(user.role)) return json({ error: 'Sin permisos.' }, 403);
      validateId(productId);
      if (!request) return json({ media: await deps.list(productId) });
      const origin = request.headers.get('origin');
      if ((origin && origin !== new URL(request.url).origin) || request.headers.get('sec-fetch-site') === 'cross-site') {
        return json({ error: 'Origen no permitido.' }, 403);
      }
      const text = await request.text();
      if (text.length > 5000) throw new ProductMediaValidationError('Solicitud demasiado grande.');
      const ids = parseProductMediaInput(JSON.parse(text));
      return json({ media: await deps.set(productId, ids, user.username) });
    } catch (error) {
      if (error instanceof ProductMediaValidationError || error instanceof SyntaxError) {
        return json({ error: 'Galería de producto no válida.' }, 400);
      }
      if (error instanceof ProductMediaNotFoundError) return json({ error: 'Producto no encontrado.' }, 404);
      return json({ error: 'No se pudo procesar la galería.' }, 500);
    }
  }
  return {
    GET: (productId: string) => run(productId),
    PUT: (request: Request, productId: string) => run(productId, request),
  };
}
