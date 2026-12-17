import { BrandId } from '../types';
import { ASSETS } from '../links';

export interface BrandConfig {
  id: BrandId;
  name: string;
  tagline: string;
  locationLabel: string;
  productionDomain: string;
  logoPath: string;
  accentColor: string;
  accentAccessible: string;
  surfacePrimary: string;
}

export const BRANDS: Record<BrandId, BrandConfig> = {
  gratitud: {
    id: 'gratitud',
    name: 'Gratitud Coffee',
    tagline: 'Specialty Coffee | Ancestral | Holistic',
    locationLabel: 'Modelia, Bogotá',
    productionDomain: 'gratitud.shop',
    logoPath: ASSETS.logos.gratitud,
    accentColor: '#FF6100',
    accentAccessible: '#FF6100',
    surfacePrimary: '#F6F5F0',
  },
  almas: {
    id: 'almas',
    name: 'Almas en Gratitud',
    tagline: 'Acompañamiento espiritual, reflexión y presencia',
    locationLabel: 'Felipe Trujillo · Bogotá & en línea',
    productionDomain: 'almasengratitud.com',
    logoPath: ASSETS.logos.almas,
    accentColor: '#C6A56D',
    accentAccessible: '#856632',
    surfacePrimary: '#FAF7F2',
  },
};

export const FELIPE_PROFILE = {
  name: 'Felipe Trujillo',
  credential:
    'Teólogo y magíster en filosofía contemporánea, con estudios doctorales en filosofía',
  roleSummary:
    'Anfitrión de un espacio de reflexión, acompañamiento espiritual y diálogo simbólico en Almas en Gratitud.',
  disclaimer:
    'Las prácticas de acompañamiento espiritual, tarot evolutivo, constelaciones y limpiezas energéticas ofrecen un espacio de reflexión personal y bienestar contemplativo; no sustituyen atención médica, psicológica o sanitaria profesional.',
};

