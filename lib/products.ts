import type { Pool, PoolClient, QueryResultRow } from 'pg';
import type { CoffeeProduct } from './types';
import { productToCoffee } from './product-adapters';
export { productToCoffee } from './product-adapters';
import { database } from './db';
import { isProductListed } from './catalog-availability';
import {
  JsonObject, ProductAvailability, ProductInput, ProductStatus, ProductType, PRODUCT_ID,
  ProductValidationError, mergeProductJson, parseProductInput, safeProductJson,
} from './product-validation';

export type ProductVariant = {
  id: string; name: string; sku: string | null; price_cents: number | null;
  stock_units: number | null; status: ProductStatus;
};
export type Product = {
  id: string; slug: string; name: string; type: ProductType; description: string;
  status: ProductStatus; availability: ProductAvailability; sort_order: number; coffee_metadata: JsonObject;
  variants: ProductVariant[]; label: { template_style: string; config: JsonObject } | null;
};
export type ProductRecord = Product;
export class ProductNotFoundError extends Error {}
export class ProductConflictError extends Error {}

type Queryable = Pick<Pool, 'query'> | Pick<PoolClient, 'query'>;
const columns = `p.id, p.slug, p.name, p.type, p.description, p.status, p.availability, p.sort_order, p.coffee_metadata`;
function selectProducts(published = false) {
  return `select ${columns},
    coalesce((select jsonb_agg(jsonb_build_object(
      'id', v.id, 'name', v.name, 'sku', v.sku, 'price_cents', v.price_cents,
      'stock_units', v.stock_units, 'status', v.status) order by v.created_at, v.id)
      from gratitud.product_variants v where v.product_id = p.id
      ${published ? "and v.status = 'published'" : ''}), '[]'::jsonb) as variants,
    ${published ? 'null::jsonb' : `(select jsonb_build_object('template_style', l.template_style, 'config', l.config)
      from gratitud.product_labels l where l.product_id = p.id)`} as label
    from gratitud.products p`;
}
function sanitized(row: QueryResultRow): Product {
  // Explicit projection avoids ever returning the private legacy snapshot.
  const metadata = row.coffee_metadata ?? {};
  return {
    id: row.id, slug: row.slug, name: row.name, type: row.type, description: row.description,
    status: row.status, availability: row.availability === 'coming_soon' || row.availability === 'sold_out' ? row.availability : 'available', sort_order: row.sort_order,
    coffee_metadata: safeProductJson(metadata) as JsonObject,
    variants: row.variants ?? [],
    label: row.label ? {
      template_style: row.label.template_style,
      config: safeProductJson(row.label.config) as JsonObject,
    } : null,
  };
}
function assertId(id: string) {
  if (!PRODUCT_ID.test(id)) throw new ProductValidationError('Identificador no válido.');
}

export function createProductsRepository(pool: Pool) {
  async function read(id: string, connection: Queryable = pool) {
    assertId(id);
    const { rows } = await connection.query(`${selectProducts()} where p.id = $1`, [id]);
    if (!rows[0]) throw new ProductNotFoundError('Producto no encontrado.');
    return sanitized(rows[0]);
  }

  async function write(raw: unknown, actor: string, id?: string): Promise<Product> {
    if (id) assertId(id);
    const input = parseProductInput(raw, Boolean(id));
    if (!actor.trim()) throw new ProductValidationError('Actor requerido.');
    const client = await pool.connect();
    try {
      await client.query('begin');
      let productId = id;
      if (!productId) {
        const { rows } = await client.query(
          `insert into gratitud.products (slug, name, type, description, status, availability, sort_order, coffee_metadata)
           values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb) returning id`,
          [input.slug, input.name, input.type, input.description, input.status, input.availability ?? 'available', input.sort_order,
            JSON.stringify(input.coffee_metadata ?? {})],
        );
        productId = rows[0].id;
      } else {
        const locked = await client.query(
          'select id, coffee_metadata from gratitud.products where id = $1 for update', [productId],
        );
        if (!locked.rows[0]) throw new ProductNotFoundError('Producto no encontrado.');
        const sets: string[] = [];
        const values: unknown[] = [productId];
        for (const field of ['name', 'type', 'description', 'status', 'availability', 'sort_order'] as const) {
          if (input[field] !== undefined) {
            values.push(input[field]);
            sets.push(`${field} = $${values.length}`);
          }
        }
        if (input.coffee_metadata) {
          values.push(JSON.stringify(mergeProductJson(locked.rows[0].coffee_metadata, input.coffee_metadata)));
          sets.push(`coffee_metadata = $${values.length}::jsonb`);
        }
        if (sets.length) await client.query(`update gratitud.products set ${sets.join(', ')} where id = $1`, values);
      }
      await writeChildren(client, productId!, input);
      await client.query(
        `insert into shared.audit_log (actor, action, entity, entity_id, diff)
         values ($1,$2,'product',$3,$4::jsonb)`,
        [actor, id ? (input.status === 'archived' ? 'product.archive' : 'product.update') : 'product.create',
          productId, JSON.stringify({ changes: input, fields: Object.keys(input), status: input.status ?? null,
            variant_ids: input.variants?.flatMap(v => v.id ? [v.id] : []) ?? [] })],
      );
      const result = await read(productId!, client);
      await client.query('commit');
      return result;
    } catch (error) {
      await client.query('rollback');
      if ((error as { code?: string }).code === '23505') throw new ProductConflictError('El slug ya existe.');
      throw error;
    } finally {
      client.release();
    }
  }

  return {
    get: read,
    async list() {
      const { rows } = await pool.query(`${selectProducts()} order by p.sort_order, p.slug limit 500`);
      return rows.map(sanitized);
    },
    async listPublished() {
      const { rows } = await pool.query(
        `${selectProducts(true)} where p.status = 'published' order by p.sort_order, p.slug limit 500`,
      );
      return rows.map(sanitized);
    },
    create: (input: unknown, actor: string) => write(input, actor),
    update: (id: string, input: unknown, actor: string) => write(input, actor, id),
  };
}

async function writeChildren(client: PoolClient, productId: string, input: ProductInput) {
  for (const variant of input.variants ?? []) {
    const values = [productId, variant.name, variant.sku, variant.price_cents, variant.stock_units, variant.status];
    if (variant.id) {
      const updated = await client.query(
        `update gratitud.product_variants set name=$2, sku=$3, price_cents=$4, stock_units=$5, status=$6
         where product_id=$1 and id=$7 returning id`, [...values, variant.id],
      );
      if (!updated.rowCount) throw new ProductValidationError('La variante no pertenece al producto.');
    } else {
      await client.query(
        `insert into gratitud.product_variants (product_id,name,sku,price_cents,stock_units,status)
         values ($1,$2,$3,$4,$5,$6)`, values,
      );
    }
  }
  if (input.label) {
    const existing = await client.query('select config from gratitud.product_labels where product_id=$1', [productId]);
    const config = mergeProductJson(existing.rows[0]?.config ?? {}, input.label.config);
    await client.query(
      `insert into gratitud.product_labels (product_id,template_style,config) values ($1,$2,$3::jsonb)
       on conflict (product_id) do update set template_style=excluded.template_style, config=excluded.config`,
      [productId, input.label.template_style, JSON.stringify(config)],
    );
  }
}

export function productsRepository() {
  return createProductsRepository(database());
}

/** For future server consumers only. No public routes are connected here. */
export async function listPublishedProducts() {
  return productsRepository().listPublished();
}

export async function listPublishedCoffees(): Promise<CoffeeProduct[]> {
  return (await listPublishedProducts())
    .filter(isProductListed)
    .filter(product => product.type === 'coffee')
    .map(productToCoffee);
}
