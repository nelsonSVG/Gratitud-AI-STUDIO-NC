import { ASSETS } from '@/lib/links';

export interface AlmasServiceArtworkSpec {
  src: string;
  alt: string;
}

const SERVICE_ARTWORK_BY_ID: Record<string, AlmasServiceArtworkSpec> = {
  'sanaciones-energeticas': {
    src: ASSETS.editorial.almasSanacionLotusTarot,
    alt: 'Grabado de flor de loto sagrada bajo sol y luna con cartas simbólicas para sanaciones energéticas',
  },
  'limpiezas-energeticas': {
    src: ASSETS.editorial.almasSomaticaCuenco,
    alt: 'Grabado de cuenco tibetano, salvia blanca y cuarzo en naranja y oro para limpiezas energéticas',
  },
  'tarot-terapeutico-evolutivo': {
    src: ASSETS.editorial.lineartAgendaTarotGold,
    alt: 'Grabado en dorado #856632 de cartas del Sol y la Luna con órbitas celestes para tarot terapéutico y evolutivo',
  },
  'constelaciones-familiares': {
    src: ASSETS.editorial.almasConstelacionesAstrolabio,
    alt: 'Grabado en dorado #856632 de astrolabio celeste, geometría sagrada y raíces ancestrales para constelaciones familiares',
  },
  'constelaciones-tarologicas': {
    src: ASSETS.editorial.lineartAlchemyMagiaGold,
    alt: 'Grabado en dorado #856632 con códice de símbolos, astrolabio y constelaciones para constelaciones tarológicas',
  },
  'trabajos-energeticos-espirituales': {
    src: ASSETS.editorial.lineartMeditationLargeGold,
    alt: 'Grabado en dorado #856632 de figura en contemplación rodeada de rayos solares y luna creciente para trabajos espirituales',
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
