/**
 * Public media registry. Source references and generation prompts stay in handoff/internal.
 * A raster extraction is not a vector original or an approved packaging replacement.
 */
export interface VisualArt {
  src: string | null;
  width: number;
  height: number;
  alt: string;
  status: 'extracted-reference' | 'generated-editorial' | 'pending';
  prompt: string;
  promptId: string;
}

export const VISUAL_ARTWORK = {
  solarCoffee: {
    src: '/assets/visual/generated/hero_solar_coffee_phi.jpg',
    width: 1024,
    height: 1024,
    alt: 'Taza de café con el símbolo phi de Gratitud entre hojas y flores de cafeto, con un sol detrás',
    status: 'generated-editorial',
    prompt: '01-taza-solar.md',
    promptId: 'P01',
  },
  lunarMountains: {
    src: '/assets/visual/generated/footer_lunar_mountains_art.jpg',
    width: 1280,
    height: 720,
    alt: 'Luna creciente y estrellas sobre montañas grabadas en naranja',
    status: 'generated-editorial',
    prompt: '02-luna-montanas.md',
    promptId: 'P02',
  },
  coffeeBranch: {
    src: '/assets/visual/generated/catas_botanical_coffee_branch.jpg',
    width: 1200,
    height: 900,
    alt: 'Rama de café con hojas, cerezas, flores y utensilios de cata en grabado naranja',
    status: 'generated-editorial',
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
    src: '/assets/visual/generated/almas_sanacion_lotus_tarot.jpg',
    width: 1024,
    height: 1024,
    alt: 'Flor de loto sagrada bajo sol y luna con dos cartas de tarot en naranja y oro antiguo',
    status: 'generated-editorial',
    prompt: '08-almas-sanacion-tarot.md',
    promptId: 'P08',
  },
  almasConstelaciones: {
    src: '/assets/visual/generated/almas_constelaciones_astrolabio.jpg',
    width: 1024,
    height: 1024,
    alt: 'Astrolabio celeste, geometría sagrada, raíces ancestrales y luna en naranja y oro antiguo',
    status: 'generated-editorial',
    prompt: '09-almas-constelaciones.md',
    promptId: 'P09',
  },
  almasSomatica: {
    src: '/assets/visual/generated/almas_somatica_energia_cuenco.jpg',
    width: 1024,
    height: 1024,
    alt: 'Cuenco tibetano, salvia, cuarzo y ondas de respiración bajo halo solar-lunar en naranja y oro',
    status: 'generated-editorial',
    prompt: '10-almas-somatica-cuenco.md',
    promptId: 'P10',
  },
} as const satisfies Record<string, VisualArt>;

export type VisualArtId = keyof typeof VISUAL_ARTWORK;

export const VISUAL_PHOTOS = {
  venue: { src: '/assets/visual/photos/real/venue-bar.webp', kind: 'real' },
  room: { src: '/assets/visual/photos/real/venue-room.webp', kind: 'real' },
  pour: { src: '/assets/visual/photos/conceptual/coffee-pour.webp', kind: 'conceptual' },
  kit: { src: '/assets/visual/photos/conceptual/ritual-still-life.webp', kind: 'conceptual' },
} as const;
