import { ASSETS } from '@/lib/links';

export interface AlmasServiceArtworkSpec {
  src: string;
  alt: string;
}

const SERVICE_ARTWORK_BY_ID: Record<string, AlmasServiceArtworkSpec> = {
  'sanaciones-energeticas': {
    src: ASSETS.editorial.almasSanacionLotusGold,
    alt: 'Grabado en dorado #856632 de flor de loto sagrada sobre agua con rayos solares y ramas de olivo para sanaciones energéticas',
  },
  'limpiezas-energeticas': {
    src: ASSETS.editorial.almasLimpiezaBowlGold,
    alt: 'Grabado en dorado #856632 de cuenco tibetano, salvia blanca humeante, cuarzo y sol lunar para limpiezas energéticas',
  },
  'tarot-terapeutico-evolutivo': {
    src: ASSETS.editorial.almasTarotConstellationsGold,
    alt: 'Grabado en dorado #856632 de cartas del Sol, la Luna y la Estrella con mapa estelar y péndulo para tarot terapéutico',
  },
  'constelaciones-familiares': {
    src: ASSETS.editorial.almasConstelacionFamiliaGold,
    alt: 'Grabado en dorado #856632 de árbol de la vida con raíces profundas, anillos orbitales y constelaciones para constelaciones familiares',
  },
  'constelaciones-tarologicas': {
    src: ASSETS.editorial.almasHolisticEmblemGold,
    alt: 'Grabado circular en dorado #856632 de manos sosteniendo el sol, la luna y loto entre constelaciones para constelaciones tarológicas',
  },
  'trabajos-energeticos-espirituales': {
    src: ASSETS.editorial.almasTrabajosEspiritualesGold,
    alt: 'Grabado en dorado #856632 de llama ceremonial en mandala de triple luna y ramas de laurel para trabajos energéticos y espirituales',
  },
  'liberaciones-energetico-somaticas': {
    src: ASSETS.editorial.almasSomaticBreathGold,
    alt: 'Grabado en dorado #856632 de respiración consciente, cuenco tibetano y ondas somáticas',
  },
};

export function getAlmasServiceArtwork(serviceId: string): AlmasServiceArtworkSpec {
  return (
    SERVICE_ARTWORK_BY_ID[serviceId] ?? {
      src: ASSETS.editorial.almasSanacionLotusTarot,
      alt: 'Grabado simbólico de Almas en Gratitud en naranja y oro antiguo',
    }
  );
}
