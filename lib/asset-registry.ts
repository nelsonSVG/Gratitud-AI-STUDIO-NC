/**
 * Registro único de recursos visuales.
 *
 * Una sola fuente de verdad para saber qué imagen existe, de qué marca es,
 * para qué se usa y en qué estado está. `ASSETS.md` se mantiene a partir de
 * este archivo: si un recurso no está aquí, no está aprobado.
 *
 * Estados:
 * - `en-uso`: aparece en una página pública o del panel.
 * - `reserva`: aprobado y disponible, sin colocación actual.
 * - `sin-uso`: conservado por historial, no debe publicarse.
 * - `interno`: material de trabajo, nunca público.
 */

export type AssetBrand = 'gratitud' | 'almas' | 'shared';
export type AssetStatus = 'en-uso' | 'reserva' | 'sin-uso' | 'interno';
export type AssetKind = 'logo' | 'foto' | 'producto' | 'ilustracion' | 'icono' | 'pictograma' | 'empaque' | 'campana';

export interface VisualAsset {
  id: string;
  brand: AssetBrand;
  kind: AssetKind;
  path: string;
  format: 'svg' | 'png' | 'webp' | 'jpg';
  status: AssetStatus;
  /** Páginas o superficies donde aparece. Vacío si está en reserva. */
  usedOn: string[];
  /** Uso previsto, en una línea. */
  purpose: string;
  /** Original vectorial, derivado rasterizado o material de trabajo. */
  origin: 'original' | 'derivado' | 'interno';
}

const KIT = '/regalos/kit-navidad';
const HOME = '/';

export const CAMPAIGN_ASSETS: VisualAsset[] = [
  {
    id: 'kit-combo-completo',
    brand: 'gratitud',
    kind: 'producto',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT, HOME],
    purpose: 'Hero de la landing y sección de la home: máquina y bolsa Ancestros.',
    origin: 'derivado',
  },
  {
    id: 'kit-hero-composicion',
    brand: 'gratitud',
    kind: 'producto',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/hero/composicion-completa.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Composición del hero en una sola imagen. Respaldo y redes.',
    origin: 'derivado',
  },
  {
    id: 'kit-hero-orbita-posterior',
    brand: 'gratitud',
    kind: 'producto',
    path: '/assets/gratitud/productos/kit-navidad/hero/01-orbita-posterior.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Capa posterior del hero. Paralaje lento.',
    origin: 'derivado',
  },
  {
    id: 'kit-hero-taza',
    brand: 'gratitud',
    kind: 'producto',
    path: '/assets/gratitud/productos/kit-navidad/hero/02-taza.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Capa de la taza. No está incluida en el kit y la página lo aclara.',
    origin: 'derivado',
  },
  {
    id: 'kit-hero-maquina',
    brand: 'gratitud',
    kind: 'producto',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/hero/03-maquina.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Capa de la máquina. Ancla del producto en el hero.',
    origin: 'derivado',
  },
  {
    id: 'kit-hero-bolsa',
    brand: 'gratitud',
    kind: 'producto',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/hero/04-bolsa.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Capa de la bolsa Ancestros. Ancla del producto en el hero.',
    origin: 'derivado',
  },
  {
    id: 'kit-hero-orbita-anterior',
    brand: 'gratitud',
    kind: 'producto',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/hero/05-orbita-anterior.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Capa anterior del hero. Paralaje más rápido.',
    origin: 'derivado',
  },
  {
    id: 'kit-espresso-portatil',
    brand: 'gratitud',
    kind: 'producto',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/espresso-portatil.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Bloque de contenido: detalle de la máquina.',
    origin: 'derivado',
  },
  {
    id: 'kit-ancestros-250g',
    brand: 'gratitud',
    kind: 'producto',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/ancestros-250g.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Bloque de contenido: bolsa del blend Ancestros de 250 g.',
    origin: 'derivado',
  },
  {
    id: 'navidad-regalo-orbitas',
    brand: 'gratitud',
    kind: 'ilustracion',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/regalo-espresso-orbitas.webp',
    format: 'webp',
    status: 'reserva',
    usedOn: [],
    purpose: 'Reserva para correo y redes. La home usa la foto del producto.',
    origin: 'derivado',
  },
  {
    id: 'navidad-taza-notas-ancestros',
    brand: 'gratitud',
    kind: 'ilustracion',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/taza-notas-ancestros.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Notas de cata de Ancestros: cereza, uva, cacao, chocolate.',
    origin: 'derivado',
  },
  {
    id: 'navidad-brujula-cafe',
    brand: 'gratitud',
    kind: 'ilustracion',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/brujula-cafe.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Bloque de viaje y libertad: brújula, montañas y cafetal.',
    origin: 'derivado',
  },
  {
    id: 'navidad-regalo-estrellas',
    brand: 'gratitud',
    kind: 'ilustracion',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/regalo-estrellas-botanicas.webp',
    format: 'webp',
    status: 'reserva',
    usedOn: [],
    purpose: 'Reserva para correo de temporada y redes.',
    origin: 'derivado',
  },
  {
    id: 'navidad-banner-estrellas',
    brand: 'gratitud',
    kind: 'ilustracion',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/banner-cafe-estrellas.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [HOME, KIT],
    purpose: 'Divisor grabado entre bloques. Uno por página como máximo.',
    origin: 'derivado',
  },
  {
    id: 'navidad-orbita-cafe',
    brand: 'gratitud',
    kind: 'ilustracion',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/orbita-cafe-artesanal.webp',
    format: 'webp',
    status: 'en-uso',
    usedOn: [KIT],
    purpose: 'Cierre de la landing: el kit grabado con sol y luna.',
    origin: 'derivado',
  },
  {
    id: 'navidad-espresso-sol-luna',
    brand: 'gratitud',
    kind: 'ilustracion',
    path: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/campana-navidad/espresso-sol-luna.webp',
    format: 'webp',
    status: 'reserva',
    usedOn: [],
    purpose: 'Reserva. Variante cercana a la órbita del café artesanal.',
    origin: 'derivado',
  },
  {
    id: 'navidad-post-combo',
    brand: 'gratitud',
    kind: 'campana',
    path: '/internal/design/campanas/navidad/post-combo-navidad.png',
    format: 'png',
    status: 'interno',
    usedOn: [],
    purpose: 'Post original de la oferta. Muestra $185.000: no republicar sin actualizar el precio.',
    origin: 'interno',
  },
];

const LINE_ICON_NAMES = [
  'cherry',
  'chocolate',
  'coffee-bag',
  'coffee-beans',
  'crema',
  'espresso-cup',
  'espresso-machine',
  'gift',
  'grape',
  'mountain',
  'travel',
  'work',
] as const;

/** Los 12 iconos de línea son originales vectoriales en trazo 1.35. */
export const LINE_ICONS: VisualAsset[] = LINE_ICON_NAMES.map((name) => ({
  id: `linea-${name}`,
  brand: 'gratitud',
  kind: 'icono' as const,
  path: `/assets/gratitud/iconos/linea/${name}.svg`,
  format: 'svg' as const,
  status: 'en-uso' as const,
  usedOn: [KIT, HOME],
  purpose: 'Icono de línea 24 px. Hereda color con currentColor desde BrandIcon.',
  origin: 'original' as const,
}));

const PICTOGRAM_NAMES = [
  'buddha',
  'cherry',
  'chocolate',
  'coffee-bag',
  'coffee-beans',
  'coffee-branch',
  'crema',
  'energy',
  'espresso-cup',
  'espresso-machine',
  'gift',
  'grape',
  'incense',
  'lotus',
  'mandala',
  'meditation',
  'moon',
  'mountain',
  'quartz',
  'sun',
  'tarot',
  'travel',
  'work',
  'delivery',
  'pickup',
  'order-confirmed',
  'cash-on-delivery',
  'location',
  'whatsapp',
] as const;

export const PICTOGRAMS: VisualAsset[] = PICTOGRAM_NAMES.map((name) => ({
  id: `pictograma-${name}`,
  brand: 'gratitud',
  kind: 'pictograma' as const,
  path: `/assets/gratitud/iconos/pictogramas/${name}.webp`,
  format: 'webp' as const,
  status: ['buddha', 'tarot', 'lotus', 'meditation', 'moon', 'sun', 'incense', 'quartz', 'mandala', 'energy', 'coffee-branch'].includes(name)
    ? ('reserva' as const)
    : ('en-uso' as const),
  usedOn: ['buddha', 'tarot', 'lotus', 'meditation', 'moon', 'sun', 'incense', 'quartz', 'mandala', 'energy', 'coffee-branch'].includes(name)
    ? []
    : [KIT],
  purpose:
    'Pictograma ilustrado 56 a 96 px. El original de 512 px vive en pictogramas/originales/.',
  origin: 'derivado' as const,
}));

export const BRAND_ASSETS: VisualAsset[] = [
  {
    id: 'logo-gratitud',
    brand: 'gratitud',
    kind: 'logo',
    path: '/assets/gratitud/logos/GRATITUD_1_79d495e9.svg',
    format: 'svg',
    status: 'en-uso',
    usedOn: ['/todas las páginas'],
    purpose: 'Logo principal de Gratitud Coffee.',
    origin: 'original',
  },
  {
    id: 'logo-almas',
    brand: 'almas',
    kind: 'logo',
    path: '/assets/almas/logos/ALMAS_1_363cccd7.svg',
    format: 'svg',
    status: 'en-uso',
    usedOn: ['/almas'],
    purpose: 'Logo principal de Almas en Gratitud.',
    origin: 'original',
  },
  {
    id: 'simbolo-phi',
    brand: 'shared',
    kind: 'logo',
    path: '/assets/gratitud/logos/SIMBOLO_3_585aa869.svg',
    format: 'svg',
    status: 'en-uso',
    usedOn: ['/favicon', HOME, KIT],
    purpose: 'Símbolo Phi oficial. Favicon, hero y thumbnails.',
    origin: 'original',
  },
];

/** Iconografía original de notas, preparación y estados (10 de diciembre de 2026). */
const NOTE_ICON_SLUGS = [
  'banana', 'blackberry', 'bright-body', 'cardamom', 'cherry', 'chile', 'chocolate', 'cocoa',
  'coconut', 'creamy-body', 'elderflower', 'grape', 'guava', 'hibiscus', 'honey', 'lemongrass',
  'mint', 'orange', 'panela', 'passion-fruit', 'passionflower', 'pineapple', 'raspberry',
  'red-fruits', 'rose', 'saffron', 'silky-body', 'spices', 'strawberry', 'vanilla',
  'watermelon', 'white-sugar', 'yellow-fruits',
];
const BREW_ICON_SLUGS = [
  'brew-aeropress', 'brew-cold-brew', 'brew-espresso', 'brew-filter', 'brew-french-press',
  'brew-moka', 'brew-v60', 'coffee-beans', 'coffee-ground',
];

export const NOTE_ICONS: VisualAsset[] = NOTE_ICON_SLUGS.map((slug) => ({
  id: `nota-${slug}`,
  brand: 'gratitud' as const,
  kind: 'icono' as const,
  path: `/assets/gratitud/iconos/notas/note-${slug}.webp`,
  format: 'webp' as const,
  status: slug === 'mint' ? 'reserva' as const : 'en-uso' as const,
  usedOn: slug === 'mint' ? [] : ['/cafes/[slug]'],
  purpose: 'Icono de nota de cata, 24 px. Original rasterizado de 1024 px en internal/design/iconografia.',
  origin: 'original' as const,
}));

export const BREW_ICONS: VisualAsset[] = BREW_ICON_SLUGS.map((slug) => ({
  id: `preparacion-${slug}`,
  brand: 'gratitud' as const,
  kind: 'icono' as const,
  path: `/assets/gratitud/iconos/preparacion/${slug}.webp`,
  format: 'webp' as const,
  status: slug === 'coffee-beans' || slug === 'coffee-ground' ? 'reserva' as const : 'en-uso' as const,
  usedOn: slug === 'coffee-beans' || slug === 'coffee-ground' ? [] : ['/cafes/[slug]'],
  purpose: 'Icono de método de preparación, 24 px.',
  origin: 'original' as const,
}));

export const STATE_ICONS: VisualAsset[] = (['state-coming-soon', 'state-sold-out'] as const).map((slug) => ({
  id: `estado-${slug.replace('state-', '')}`,
  brand: 'gratitud' as const,
  kind: 'icono' as const,
  path: `/assets/gratitud/iconos/estados/${slug}.webp`,
  format: 'webp' as const,
  status: 'en-uso' as const,
  usedOn: ['/cafes', '/tienda', '/cafes/[slug]', '/tienda/[slug]'],
  purpose: 'Icono de estado del producto: agotado o próximamente.',
  origin: 'original' as const,
}));

export const VISUAL_ASSETS: VisualAsset[] = [
  ...BRAND_ASSETS,
  ...CAMPAIGN_ASSETS,
  ...LINE_ICONS,
  ...PICTOGRAMS,
  ...NOTE_ICONS,
  ...BREW_ICONS,
  ...STATE_ICONS,
];

export function assetsByStatus(status: AssetStatus): VisualAsset[] {
  return VISUAL_ASSETS.filter((asset) => asset.status === status);
}

export function assetsByBrand(brand: AssetBrand): VisualAsset[] {
  return VISUAL_ASSETS.filter((asset) => asset.brand === brand);
}
