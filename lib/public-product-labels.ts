import 'server-only';
import type { Pool } from 'pg';
import type { CoffeeProduct, LabelConfig, LabelTemplateStyle } from './types';
import { labelConfigFromCoffee, validateLabelOverflow } from './label-svg';
import { database } from './db';

const styles: LabelTemplateStyle[] = ['editorial', 'blend', 'hidro-honey', 'competencia', 'christmas', 'decaf'];
const textFields = [
  'commercialReference', 'variety', 'process', 'edition', 'notes', 'region',
  'country', 'weight', 'accentText', 'kickerText', 'customBadgeText',
] as const;
const enums = {
  language: ['es', 'en'],
  designMode: ['template', 'canvas', 'custom_image'],
  align: ['left', 'center'],
  logoAlign: ['left', 'center', 'right'],
  titleWeight: ['light', 'regular', 'bold', 'black'],
  stripVariant: ['none', 'hidro-pastel', 'christmas-bokeh', 'solid'],
  specialVariant: ['none', 'competencia-header', 'hidro-honey-script', 'decaf-ropes', 'christmas-script'],
  customArtworkFit: ['cover', 'contain'],
} as const;
const ranges = {
  widthMm: [40, 140], heightMm: [60, 180],
  logoScale: [0.7, 1.25], titleScale: [0.75, 1.25], titleTracking: [0, 0.42],
  bodyScale: [0.8, 1.25], contentOffsetX: [-5, 5], contentOffsetY: [-4, 8],
} as const;
const sections = ['edition', 'variety', 'process', 'notes', 'region', 'weight'] as const;
const restrictedText = /\b(creator|farm|producer|supplier|provider|finca|proveedor|productor)\b/i;
const record = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

/**
 * Only known template controls cross the server/client boundary. Never spread
 * persisted JSON: legacy snapshots, filenames and opaque artwork stay private.
 * A malformed known control rejects the whole saved label, not other coffees.
 */
export function projectPublicProductLabel(coffee: CoffeeProduct, templateStyle: unknown, config: unknown): LabelConfig {
  const fallback = labelConfigFromCoffee(coffee);
  if (!record(config) || !styles.includes(templateStyle as LabelTemplateStyle)) return fallback;
  const label = labelConfigFromCoffee({ ...coffee, templateStyle: templateStyle as LabelTemplateStyle });
  const projected: Record<string, unknown> = {};
  const has = (key: string) => Object.hasOwn(config, key);

  for (const key of textFields) {
    if (!has(key)) continue;
    const value = config[key];
    if (typeof value !== 'string' || value.length > 2000 ||
        restrictedText.test(value) || /[<>\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value)) return fallback;
    projected[key] = value;
  }
  for (const [key, allowed] of Object.entries(enums)) {
    if (!has(key)) continue;
    if (typeof config[key] !== 'string' || !(allowed as readonly string[]).includes(config[key])) return fallback;
    projected[key] = config[key];
  }
  for (const [key, [min, max]] of Object.entries(ranges)) {
    if (!has(key)) continue;
    const value = config[key];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) return fallback;
    projected[key] = value;
  }
  for (const key of ['showRightStrip', 'showStars'] as const) {
    if (!has(key)) continue;
    if (typeof config[key] !== 'boolean') return fallback;
    projected[key] = config[key];
  }
  if (has('accentColor')) {
    if (typeof config.accentColor !== 'string' || !/^#[0-9a-f]{6}$/i.test(config.accentColor)) return fallback;
    projected.accentColor = config.accentColor;
  }
  if (projected.designMode === 'custom_image') {
    const artwork = config.customArtworkDataUrl;
    if (typeof artwork !== 'string' || artwork.length > 2_000_000 ||
        !/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=\s]+$/i.test(artwork)) return fallback;
    projected.customArtworkDataUrl = artwork;
  }
  if (has('visibleSections')) {
    if (!record(config.visibleSections)) return fallback;
    const visible = { ...label.visibleSections };
    for (const key of sections) {
      if (!Object.hasOwn(config.visibleSections, key)) continue;
      if (typeof config.visibleSections[key] !== 'boolean') return fallback;
      visible[key] = config.visibleSections[key];
    }
    projected.visibleSections = visible;
  }
  const result: LabelConfig = { ...label, ...projected };
  return validateLabelOverflow(result).isValid ? result : fallback;
}

/** Separate from listPublishedProducts, whose general public DTO has no labels. */
export async function listPublicProductLabels(
  coffees: CoffeeProduct[], pool?: Pick<Pool, 'query'>,
): Promise<Record<string, LabelConfig>> {
  if (!coffees.length) return {};
  const { rows } = await (pool ?? database()).query(
    `select p.slug, l.template_style, l.config
     from gratitud.products p
     join gratitud.product_labels l on l.product_id = p.id
     where p.status = 'published' and p.type = 'coffee'
       and p.slug = any($1::text[])`,
    [coffees.map(coffee => coffee.id)],
  );
  const bySlug = new Map(rows.map(row => [row.slug, row]));
  return Object.fromEntries(coffees.map(coffee => {
    const row = bySlug.get(coffee.id);
    return [coffee.id, row
      ? projectPublicProductLabel(coffee, row.template_style, row.config)
      : labelConfigFromCoffee(coffee)];
  }));
}
