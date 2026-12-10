import type { Pool } from 'pg';
import type { MeditationKitProduct } from './types';
import type { MeditationKitRuntime } from './kit-client';
export type { MeditationKitRuntime } from './kit-client';
import { database } from './db';
import { listPublishedProducts, productToCoffee, ProductNotFoundError, type Product } from './products';
import { PRODUCT_ID, ProductValidationError } from './product-validation';

export type KitSettings = {
  content: MeditationKitProduct;
  allowed_coffee_ids: string[];
  default_coffee_id: string | null;
};

// Business invariant, not a fallback catalog. The complete editorial seed lives in data/shared.
const components = [
  'Café de especialidad 250 g', 'Sahumerio de salvia blanca', 'Resina de copal',
  'Palo santo', 'Cuenco artesanal de cerámica', 'Incienso', 'Guía de meditación',
];
function invalid(): never { throw new ProductValidationError('Configuración del kit no válida.'); }
function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) invalid();
  return value as Record<string, unknown>;
}
function text(value: unknown): string {
  if (typeof value !== 'string' || !value.trim() || value.length > 5000) invalid();
  return value;
}
function uuid(value: unknown): string {
  if (typeof value !== 'string' || !PRODUCT_ID.test(value)) invalid();
  return value.toLowerCase();
}
function keys(value: Record<string, unknown>, allowed: string[]) {
  if (Object.keys(value).some(key => !allowed.includes(key))) invalid();
}
export function parseKitSettings(raw: unknown): KitSettings {
  const input = object(raw);
  keys(input, ['content', 'allowed_coffee_ids', 'default_coffee_id']);
  const value = object(input.content);
  const strings = ['name', 'subtitle', 'commercialStatus', 'priceStatus', 'availabilityStatus',
    'shippingStatus', 'ctaLabel', 'whatsappContext'] as const;
  keys(value, ['id', 'brandOwner', ...strings, 'contents', 'usageSteps', 'faqs']);
  if (value.id !== 'meditation-kit' || value.brandOwner !== 'gratitud') invalid();
  const contents = value.contents;
  if (!Array.isArray(contents) || contents.length !== 7 ||
    components.some(component => !contents.includes(component))) invalid();
  const pairs = (raw: unknown, fields: [string, string]) => {
    if (!Array.isArray(raw) || raw.length < 1 || raw.length > 30) invalid();
    return raw.map(item => {
      const entry = object(item);
      keys(entry, fields);
      return { [fields[0]]: text(entry[fields[0]]), [fields[1]]: text(entry[fields[1]]) };
    });
  };
  const content = {
    id: 'meditation-kit', brandOwner: 'gratitud',
    ...Object.fromEntries(strings.map(key => [key, text(value[key])])),
    contents: [...contents],
    usageSteps: pairs(value.usageSteps, ['title', 'detail']),
    faqs: pairs(value.faqs, ['question', 'answer']),
  } as MeditationKitProduct;
  const rawIds = input.allowed_coffee_ids ?? [];
  if (!Array.isArray(rawIds) || rawIds.length > 500) invalid();
  const ids = rawIds.map(uuid);
  if (new Set(ids).size !== ids.length) invalid();
  const defaultId = input.default_coffee_id == null ? null : uuid(input.default_coffee_id);
  if (defaultId && ids.length && !ids.includes(defaultId)) invalid();
  return { content, allowed_coffee_ids: ids, default_coffee_id: defaultId };
}

export function createKitRepository(pool: Pool) {
  return {
    async getKitSettings(productId: string): Promise<KitSettings | null> {
      uuid(productId);
      const product = await pool.query('select id, type from gratitud.products where id=$1', [productId]);
      if (!product.rows[0]) throw new ProductNotFoundError('Producto no encontrado.');
      if (product.rows[0].type !== 'kit') invalid();
      const { rows } = await pool.query(
        'select content, allowed_coffee_ids, default_coffee_id from gratitud.kit_settings where product_id=$1', [productId]);
      return rows[0] ? parseKitSettings(rows[0]) : null;
    },
    async saveKitSettings(productId: string, raw: unknown, actor: string): Promise<KitSettings> {
      uuid(productId);
      const input = parseKitSettings(raw);
      text(actor);
      const client = await pool.connect();
      try {
        await client.query('begin');
        const product = await client.query('select id, type from gratitud.products where id=$1 for update', [productId]);
        if (!product.rows[0]) throw new ProductNotFoundError('Producto no encontrado.');
        if (product.rows[0].type !== 'kit') invalid();
        const ids = [...new Set([...input.allowed_coffee_ids, ...(input.default_coffee_id ? [input.default_coffee_id] : [])])];
        if (ids.length) {
          const coffees = await client.query(
            `select id from gratitud.products where id=any($1::uuid[]) and type='coffee'
             and status='published' for share`, [ids]);
          if (coffees.rows.length !== ids.length) invalid();
        }
        await client.query(
          `insert into gratitud.kit_settings (product_id,content,allowed_coffee_ids,default_coffee_id)
           values ($1,$2::jsonb,$3::uuid[],$4::uuid)
           on conflict (product_id) do update set content=excluded.content,
           allowed_coffee_ids=excluded.allowed_coffee_ids,default_coffee_id=excluded.default_coffee_id`,
          [productId, JSON.stringify(input.content), input.allowed_coffee_ids, input.default_coffee_id]);
        await client.query(
          `insert into shared.audit_log (actor,action,entity,entity_id,diff)
           values ($1,'product.kit.set','product',$2,$3::jsonb)`,
          [actor, productId, JSON.stringify(input)]);
        await client.query('commit');
        return input;
      } catch (error) {
        await client.query('rollback');
        throw error;
      } finally { client.release(); }
    },
  };
}
export const kitRepository = () => createKitRepository(database());
export const getKitSettings = (productId: string) => kitRepository().getKitSettings(productId);
export const saveKitSettings = (productId: string, input: unknown, actor: string) =>
  kitRepository().saveKitSettings(productId, input, actor);

export function createMeditationKitReader(deps: {
  products: () => Promise<Product[]>;
  settings: (id: string) => Promise<KitSettings | null>;
}) {
  return async (): Promise<MeditationKitRuntime | null> => {
    const products = await deps.products();
    const kit = products.find(p => p.slug === 'meditation-kit' && p.type === 'kit' && p.status === 'published');
    if (!kit) return null;
    const settings = await deps.settings(kit.id);
    if (!settings) return null;
    const variant = kit.variants.find(v => v.status === 'published');
    if (!variant) return null;
    const stockUnits = variant.stock_units;
    const priceCents = variant.price_cents;
    const coffees = products.filter(p => p.type === 'coffee' && p.status === 'published' &&
      (!settings.allowed_coffee_ids.length || settings.allowed_coffee_ids.includes(p.id)))
      .flatMap(p => {
        const variant = p.variants.find(v => v.status === 'published' && /^250\s*g$/i.test(v.name.trim()) && v.stock_units !== 0);
        return variant ? [{ ...p, variants: [variant] }] : [];
      });
    return {
      product: { ...settings.content, name: kit.name, subtitle: kit.description,
        priceStatus: priceCents === null ? 'Precio por consulta' :
          new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(priceCents / 100),
        availabilityStatus: kit.availability === 'coming_soon' ? 'Disponible próximamente'
          : kit.availability === 'sold_out' ? 'Agotado'
          : stockUnits === null ? 'Disponibilidad por consulta'
          : stockUnits === 0 ? 'Agotado' : 'Disponible' },
      productId: kit.id, stockUnits, priceCents, coffeeChoices: coffees.map(p => {
        const coffee = productToCoffee(p);
        if (coffee.stockUnits === null) coffee.inventoryStatus = 'pendiente_registrar';
        return coffee;
      }),
      defaultCoffeeId: coffees.find(p => p.id === settings.default_coffee_id)?.slug ?? null,
    };
  };
}
export const getMeditationKit = createMeditationKitReader({ products: listPublishedProducts, settings: getKitSettings });
