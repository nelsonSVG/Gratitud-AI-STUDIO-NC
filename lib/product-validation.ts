export type ProductType = 'coffee' | 'kit' | 'accessory' | 'other';
export type ProductAvailability = 'available' | 'coming_soon' | 'sold_out';
export type ProductStatus = 'draft' | 'published' | 'archived';
export type JsonObject = { [key: string]: JsonValue };
export type JsonValue = string | number | boolean | null | JsonValue[] | JsonObject;
export type ProductVariantInput = {
  id?: string;
  name: string;
  sku: string | null;
  price_cents: number | null;
  stock_units: number | null;
  status: ProductStatus;
};
export type ProductInput = {
  slug?: string;
  name?: string;
  type?: ProductType;
  description?: string;
  status?: ProductStatus;
  availability?: ProductAvailability;
  sort_order?: number;
  coffee_metadata?: JsonObject;
  variants?: ProductVariantInput[];
  label?: { template_style: string; config: JsonObject };
};

export class ProductValidationError extends Error {}
export const PRODUCT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PRIVATE_KEY = /creator|producer|supplier|provider|farm|finca|proveedor|productor|secret|password|token|apikey|credential|legacycoffee|proto|constructor/i;
const coffeeKeys = new Set(['variety', 'process', 'edition', 'presentation', 'tasting_notes', 'region', 'country',
  'inventory_status', 'recommended_bag', 'template_style']);
const has = (object: object, key: string) => Object.prototype.hasOwnProperty.call(object, key);
const fail = (): never => { throw new ProductValidationError('Datos de producto no válidos.'); };
const object = (value: unknown): Record<string, unknown> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return fail();
  return value as Record<string, unknown>;
};
const text = (value: unknown, max: number, empty = false): string => {
  if (typeof value !== 'string' || value.length > max || (!empty && !value.trim())) return fail();
  return value.trim();
};
const integer = (value: unknown): number | null => {
  if (value === null) return null;
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > 2147483647) return fail();
  return value;
};
const status = (value: unknown): ProductStatus => {
  if (value !== 'draft' && value !== 'published' && value !== 'archived') return fail();
  return value;
};
const privateKey = (key: string) => PRIVATE_KEY.test(key.replace(/[_\s-]/g, ''));

function json(value: unknown, depth = 0): JsonValue {
  if (depth > 20) return fail();
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (Array.isArray(value)) return value.map(item => json(item, depth + 1));
  const result: JsonObject = {};
  for (const [key, item] of Object.entries(object(value))) {
    if (privateKey(key)) return fail();
    result[key] = json(item, depth + 1);
  }
  return result;
}

/** Legacy records stay intact in storage; private fields never leave this boundary. */
export function safeProductJson(value: JsonValue): JsonValue {
  if (Array.isArray(value)) return value.map(safeProductJson);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => !privateKey(key))
    .map(([key, item]) => [key, safeProductJson(item)]));
}

export function mergeProductJson(current: JsonObject, patch: JsonObject): JsonObject {
  const result = { ...current };
  for (const [key, value] of Object.entries(patch)) {
    if (privateKey(key)) continue;
    const previous = current[key];
    result[key] = value && typeof value === 'object' && !Array.isArray(value) &&
      previous && typeof previous === 'object' && !Array.isArray(previous)
      ? mergeProductJson(previous, value) : value;
  }
  return result;
}

export function parseProductInput(value: unknown, patch = false): ProductInput {
  const input = object(value);
  const allowed = new Set(['name', 'type', 'description', 'status', 'availability', 'sort_order', 'coffee_metadata', 'variants', 'label',
    ...(patch ? [] : ['slug'])]);
  if (!Object.keys(input).length || Object.keys(input).some(key => !allowed.has(key))) return fail();
  const result: ProductInput = {};
  if (!patch || has(input, 'slug')) {
    result.slug = text(input.slug, 160);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result.slug)) return fail();
  }
  if (!patch || has(input, 'name')) result.name = text(input.name, 200);
  if (!patch || has(input, 'type')) {
    if (!['coffee', 'kit', 'accessory', 'other'].includes(String(input.type))) return fail();
    result.type = input.type as ProductType;
  }
  if (!patch || has(input, 'description')) result.description = text(input.description ?? '', 10000, true);
  if (!patch || has(input, 'status')) result.status = status(input.status === undefined ? 'draft' : input.status);
  if (has(input, 'availability')) {
    if (!['available', 'coming_soon', 'sold_out'].includes(String(input.availability))) return fail();
    result.availability = input.availability as ProductAvailability;
  }
  if (!patch || has(input, 'sort_order')) {
    result.sort_order = integer(input.sort_order === undefined ? 0 : input.sort_order) ?? fail();
  }
  if (has(input, 'coffee_metadata')) {
    const metadata = object(input.coffee_metadata);
    if (Object.keys(metadata).some(key => !coffeeKeys.has(key))) return fail();
    result.coffee_metadata = Object.fromEntries(Object.entries(metadata).map(([key, item]) =>
      [key, item === null ? null : text(item, 2000, true)]));
  }
  if (has(input, 'variants')) {
    if (!Array.isArray(input.variants) || input.variants.length > 100) return fail();
    const ids = new Set<string>();
    result.variants = input.variants.map(raw => {
      const variant = object(raw);
      if (Object.keys(variant).some(key => !['id', 'name', 'sku', 'price_cents', 'stock_units', 'status'].includes(key))) return fail();
      let id: string | undefined;
      if (has(variant, 'id')) {
        if (!patch || typeof variant.id !== 'string' || !PRODUCT_ID.test(variant.id)) return fail();
        id = variant.id.toLowerCase();
        if (ids.has(id)) return fail();
        ids.add(id);
      }
      return {
        ...(id ? { id } : {}),
        name: text(variant.name, 200),
        sku: variant.sku == null ? null : text(variant.sku, 100),
        price_cents: integer(variant.price_cents ?? null),
        stock_units: integer(variant.stock_units ?? null),
        status: status(variant.status ?? 'draft'),
      };
    });
  }
  if (has(input, 'label')) {
    const label = object(input.label);
    if (Object.keys(label).some(key => !['template_style', 'config'].includes(key))) return fail();
    object(label.config);
    const config = json(label.config) as JsonObject;
    if (JSON.stringify(config).length > 100000) return fail();
    result.label = { template_style: text(label.template_style, 100), config };
  }
  return result;
}
