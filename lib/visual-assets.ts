import { ASSETS } from './links';

/**
 * Public media registry. Source references and generation prompts stay in handoff/internal.
 * A raster extraction is not a vector original or an approved packaging replacement.
 */
export interface VisualArt {
  src: string | null;
  width: number;
  height: number;
  alt: string;
  status: 'extracted-reference' | 'original-lineart' | 'generated-editorial' | 'pending';
  prompt: string;
  promptId: string;
}

export const VISUAL_ARTWORK = {
  solarCoffee: {
    src: ASSETS.editorial.heroSolarCoffeePhi,
    width: 480,
    height: 478,
    alt: 'Taza de café entre hojas y flores de cafeto, con un sol detrás',
    status: 'extracted-reference',
    prompt: '01-taza-solar.md',
    promptId: 'P01',
  },
  lunarMountains: {
    src: ASSETS.editorial.footerLunarMountains,
    width: 330,
    height: 188,
    alt: 'Luna creciente y estrellas sobre montañas grabadas en naranja',
    status: 'extracted-reference',
    prompt: '02-luna-montanas.md',
    promptId: 'P02',
  },
  coffeeBranch: {
    src: ASSETS.editorial.catasBotanicalBranch,
    width: 168,
    height: 240,
    alt: 'Rama de café con hojas y cerezas en grabado naranja',
    status: 'extracted-reference',
    prompt: '03-rama-cafe.md',
    promptId: 'P03',
  },
  meditation: {
    src: '/assets/visual/generated/lineart_meditation_large.jpg',
    width: 1024,
    height: 1024,
    alt: 'Figura en meditación rodeada de rayos solares, luna creciente y hojas de cafeto',
    status: 'generated-editorial',
    prompt: '04-meditacion.md',
    promptId: 'P04',
  },
  tarot: {
    src: '/assets/visual/generated/lineart_agenda_tarot.jpg',
    width: 1200,
    height: 900,
    alt: 'Dos cartas del Sol y la Luna con órbitas y taza de café entre ramas',
    status: 'generated-editorial',
    prompt: '05-tarot-lunar.md',
    promptId: 'P05',
  },
  podcast: {
    src: '/assets/visual/generated/lineart_podcast_soul.jpg',
    width: 1024,
    height: 1024,
    alt: 'Micrófono clásico rodeado de ondas acústicas, ramas y luna creciente',
    status: 'generated-editorial',
    prompt: '06-escucha-podcast.md',
    promptId: 'P06',
  },
  formation: {
    src: '/assets/visual/generated/lineart_alchemy_magia.jpg',
    width: 1200,
    height: 900,
    alt: 'Libro abierto de símbolos con astrolabio, luna y constelaciones',
    status: 'generated-editorial',
    prompt: '07-alquimia-formacion.md',
    promptId: 'P07',
  },
  almasSanacion: {
    src: ASSETS.editorial.almasSanacionLotusTarot,
    width: 96,
    height: 96,
    alt: 'Flor de loto con halo solar en el line art original de Almas',
    status: 'original-lineart',
    prompt: '04-meditacion.md',
    promptId: 'P04',
  },
  almasConstelaciones: {
    src: ASSETS.editorial.almasConstelacionesAstrolabio,
    width: 96,
    height: 96,
    alt: 'Constelación geométrica del line art original de Almas',
    status: 'original-lineart',
    prompt: '07-alquimia-formacion.md',
    promptId: 'P07',
  },
  almasSomatica: {
    src: ASSETS.editorial.almasSomaticaCuenco,
    width: 180,
    height: 160,
    alt: 'Cuenco, taza y elementos de pausa del line art original',
    status: 'original-lineart',
    prompt: '04-meditacion.md',
    promptId: 'P04',
  },
} as const satisfies Record<string, VisualArt>;

export type VisualArtId = keyof typeof VISUAL_ARTWORK;

export const VISUAL_PHOTOS = {
  venue: { src: '/assets/visual/photos/real/venue-bar.webp', kind: 'real' },
  room: { src: '/assets/visual/photos/real/venue-room.webp', kind: 'real' },
  pour: { src: '/assets/visual/photos/conceptual/coffee-pour.webp', kind: 'conceptual' },
  kit: { src: '/assets/visual/photos/conceptual/ritual-still-life.webp', kind: 'conceptual' },
} as const;
