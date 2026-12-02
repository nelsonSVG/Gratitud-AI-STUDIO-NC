/**
 * Public media registry. Source references and generation prompts stay in handoff/internal.
 * A raster extraction is not a vector original or an approved packaging replacement.
 */
export interface VisualArt {
  src: string | null;
  width: number;
  height: number;
  alt: string;
  status: 'extracted-reference' | 'pending';
  prompt: string;
  promptId: string;
}

export const VISUAL_ARTWORK = {
  solarCoffee: {
    src: '/assets/visual/illustrations/solar-coffee.png',
    width: 480, height: 478,
    alt: 'Taza de café entre hojas y flores, con un sol detrás',
    status: 'extracted-reference', prompt: '01-taza-solar.md', promptId: 'P01',
  },
  lunarMountains: {
    src: '/assets/visual/illustrations/lunar-mountains.png',
    width: 330, height: 188,
    alt: 'Luna creciente y estrellas sobre montañas',
    status: 'extracted-reference', prompt: '02-luna-montanas.md', promptId: 'P02',
  },
  coffeeBranch: {
    src: '/assets/visual/illustrations/coffee-branch.png',
    width: 168, height: 240,
    alt: 'Rama de café con hojas y cerezas',
    status: 'extracted-reference', prompt: '03-rama-cafe.md', promptId: 'P03',
  },
  meditation: {
    src: '/assets/visual/illustrations/meditation.png',
    width: 140, height: 150,
    alt: 'Figura en meditación rodeada de rayos',
    status: 'extracted-reference', prompt: '04-meditacion.md', promptId: 'P04',
  },
  tarot: {
    src: '/assets/visual/illustrations/tarot-pair.png',
    width: 180, height: 145,
    alt: 'Dos cartas con símbolos del sol y la luna',
    status: 'extracted-reference', prompt: '05-tarot-lunar.md', promptId: 'P05',
  },
  podcast: {
    src: null, width: 640, height: 480,
    alt: 'Escucha e interioridad',
    status: 'pending', prompt: '06-escucha-podcast.md', promptId: 'P06',
  },
  formation: {
    src: null, width: 640, height: 480,
    alt: 'Símbolos y formación',
    status: 'pending', prompt: '07-alquimia-formacion.md', promptId: 'P07',
  },
} as const satisfies Record<string, VisualArt>;

export type VisualArtId = keyof typeof VISUAL_ARTWORK;

export const VISUAL_PHOTOS = {
  venue: { src: '/assets/visual/photos/real/venue-bar.webp', kind: 'real' },
  room: { src: '/assets/visual/photos/real/venue-room.webp', kind: 'real' },
  pour: { src: '/assets/visual/photos/conceptual/coffee-pour.webp', kind: 'conceptual' },
  kit: { src: '/assets/visual/photos/conceptual/ritual-still-life.webp', kind: 'conceptual' },
} as const;
