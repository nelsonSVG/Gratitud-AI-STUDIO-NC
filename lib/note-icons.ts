/**
 * Iconografía de notas de cata.
 *
 * Archivos optimizados en `/public/assets/gratitud/iconos/notas/`.
 * Los originales de 1024 px viven en `internal/design/iconografia/originales/`.
 *
 * El texto de la nota manda: si no hay coincidencia, la nota se muestra sin
 * icono en lugar de con uno equivocado.
 */

export type NoteIconRule = { pattern: RegExp; slug: string };

export const NOTE_ICON_BASE = '/assets/gratitud/iconos/notas/';

// El orden importa: lo específico va antes que lo general.
const RULES: NoteIconRule[] = [
  { pattern: /dark chocolate|sweet chocolate|chocolat/i, slug: 'note-chocolate' },
  { pattern: /cacao|cocoa/i, slug: 'note-cocoa' },
  { pattern: /ripe cherry|cherry|cereza/i, slug: 'note-cherry' },
  { pattern: /uva\b|grape/i, slug: 'note-grape' },
  { pattern: /strawberry|fresa/i, slug: 'note-strawberry' },
  { pattern: /raspberry|frambuesa/i, slug: 'note-raspberry' },
  { pattern: /blackberr|mora\b|blueberr|arándano|frutos azules/i, slug: 'note-blackberry' },
  { pattern: /red fruits|frutos rojos/i, slug: 'note-red-fruits' },
  { pattern: /watermelon|sandía/i, slug: 'note-watermelon' },
  { pattern: /passion ?fruit|maracuy/i, slug: 'note-passion-fruit' },
  { pattern: /pineapple|piña/i, slug: 'note-pineapple' },
  { pattern: /guava|guayaba/i, slug: 'note-guava' },
  { pattern: /banana|banano/i, slug: 'note-banana' },
  { pattern: /coconut\b|coco\b/i, slug: 'note-coconut' },
  { pattern: /orange|naranja/i, slug: 'note-orange' },
  { pattern: /lemongrass|limonaria/i, slug: 'note-lemongrass' },
  { pattern: /yellow fruits|frutos amarillos/i, slug: 'note-yellow-fruits' },
  { pattern: /hibiscus|jamaica/i, slug: 'note-hibiscus' },
  { pattern: /elderflower|saúco/i, slug: 'note-elderflower' },
  { pattern: /passionflower/i, slug: 'note-passionflower' },
  { pattern: /té de rosas|rose\b|rosa\b|rosas/i, slug: 'note-rose' },
  { pattern: /honey|miel\b/i, slug: 'note-honey' },
  { pattern: /panela|sugra|azúcar morena|brown sugar/i, slug: 'note-panela' },
  { pattern: /white sugar|azúcar blanco/i, slug: 'note-white-sugar' },
  { pattern: /vanilla|vainilla/i, slug: 'note-vanilla' },
  { pattern: /cardamom|cardamomo/i, slug: 'note-cardamom' },
  { pattern: /saffron|azafrán/i, slug: 'note-saffron' },
  { pattern: /chile|chili/i, slug: 'note-chile' },
  { pattern: /spic|especi/i, slug: 'note-spices' },
  { pattern: /\bmint\b|\bmenta\b/i, slug: 'note-mint' },
  { pattern: /cuerpo cremoso|creamy body/i, slug: 'note-creamy-body' },
  { pattern: /cuerpo sedoso|silky body/i, slug: 'note-silky-body' },
  { pattern: /cuerpo brillante|bright body/i, slug: 'note-bright-body' },
];

export function resolveNoteIconSlug(note: string): string | undefined {
  for (const rule of RULES) {
    if (rule.pattern.test(note)) return rule.slug;
  }
  return undefined;
}

export function noteIconPath(slug: string): string {
  return `${NOTE_ICON_BASE}${slug}.webp`;
}

const BREW_ICONS: Record<string, string> = {
  'v60-origami': 'brew-v60',
  espresso: 'brew-espresso',
  moka: 'brew-moka',
  aeropress: 'brew-aeropress',
  'prensa-francesa': 'brew-french-press',
  'cold-brew': 'brew-cold-brew',
  tradicional: 'brew-filter',
};

export function brewIconPath(techniqueId: string): string {
  const slug = BREW_ICONS[techniqueId] ?? 'brew-espresso';
  return `/assets/gratitud/iconos/preparacion/${slug}.webp`;
}

export const STATE_ICONS = {
  sold_out: '/assets/gratitud/iconos/estados/state-sold-out.webp',
  coming_soon: '/assets/gratitud/iconos/estados/state-coming-soon.webp',
} as const;
