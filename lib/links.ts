/**
 * Mapa centralizado de rutas locales del prototipo y futuros dominios de producción.
 * Permite separar ambos sitios en producción sin reescribir enlaces internos.
 */
export const PRODUCTION_DOMAINS = {
  gratitud: 'https://gratitud.shop',
  almas: 'https://almasengratitud.com',
} as const;

export const ROUTES = {
  index: '/',
  gratitud: {
    home: '/demo/gratitud',
    cafes: '/demo/gratitud/cafes',
    catas: '/demo/gratitud/catas',
    espacio: '/demo/gratitud/espacio',
    agenda: '/demo/gratitud/agenda',
    meditationKitProduct: '/demo/gratitud/productos/meditation-kit',
    meditationKitLanding: '/demo/gratitud/meditation-kit',
  },
  almas: {
    home: '/demo/almas',
    felipe: '/demo/almas/felipe',
    servicios: '/demo/almas/servicios',
    experiencias: '/demo/almas/experiencias',
    formacion: '/demo/almas/formacion',
    podcast: '/demo/almas/podcast',
  },
  admin: {
    catalogo: '/demo/admin/catalogo',
    inventario: '/demo/admin/inventario',
    etiquetas: '/demo/admin/etiquetas',
    mockups: '/demo/admin/mockups',
  },
} as const;

export const WHATSAPP_NUMBER = '573184796097';
export const WHATSAPP_DISPLAY = '318 479 6097';
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildWhatsAppUrl(contextMessage: string): string {
  const encoded = encodeURIComponent(contextMessage.trim());
  return `${WHATSAPP_BASE}?text=${encoded}`;
}

export const SVG_PARTNER_URL = 'https://svgvisual.com';

export const ASSETS = {
  logos: {
    gratitud: '/assets/aistudio/GRATITUD_1_79d495e9.svg',
    etiqueta: '/assets/aistudio/ETIQUETA_LOGO_75b55813.svg',
    almas: '/assets/aistudio/ALMAS_1_363cccd7.svg',
    simbolo: '/assets/aistudio/SIMBOLO_3_585aa869.svg',
  },
  photos: {
    felipeTarot: '/assets/aistudio/FELIPE_TRUJILLO_08614275.jpeg',
    felipePortrait: '/assets/aistudio/Felipe_Trujillo_a8cd5d0a.png',
    espacioInterior: '/assets/aistudio/ESPACIO_DE_ESPERIENCIAS_HOLISTICAS_GRATITUD_2bb07f2a.jpeg',
    barraOrigamiWide: '/assets/aistudio/IMG_1292_e65b1f7b.jpeg',
    estanteriaPosters: '/assets/aistudio/IMG_1294_f9a02a3e.jpeg',
    rinconTarotVertical: '/assets/aistudio/IMG_1295_568dfd9f.jpeg',
    salaHolisticaWide: '/assets/aistudio/IMG_1297_1abff181.jpeg',
    puertaMesas: '/assets/aistudio/IMG_1299_f029a56a.jpeg',
    bagNavidadRefA: '/assets/aistudio/IMG_1796_9bc8ad33.jpeg',
    bagNavidadRefB: '/assets/aistudio/IMG_1797_4c589dd9.jpeg',
    bagAzulRef: '/assets/aistudio/IMG_1790_2762d4af.jpeg',
    bagTransparenteRefA: '/assets/aistudio/IMG_1791_d165f0c3.jpeg',
    bagTransparenteRefB: '/assets/aistudio/IMG_1793_b487e31a.jpeg',
  },
  flyers: {
    sesiones2027: '/assets/aistudio/SESIONES_FELIPE_e257c482.jpeg',
    ritualSolsticio: '/assets/aistudio/RITUAL_DEL_SOLSTICIO_245e42b7.jpeg',
  },
  mockups: {
    azul: '/assets/aistudio/gratitud_azul_32f18d1f.png',
    transparente: '/assets/aistudio/gratitud_transparente_257da25d.png',
    navidad: '/assets/aistudio/gratitud_rojo_512a6761.png',
  },
  generated: {
    gratitudHeroPour: '/assets/generated/gratitud_hero_pour.jpg',
    bagAzul: '/assets/generated/bag_studio_azul.jpg',
    bagTransparente: '/assets/generated/bag_studio_transparente.jpg',
    bagNavidad: '/assets/generated/bag_studio_navidad.jpg',
    gratitudCatasRegalo: '/assets/generated/gratitud_catas_regalo.jpg',
    gratitudMeditationKit: '/assets/generated/gratitud_meditation_kit.jpg',
    gratitudOrigenCerezas: '/assets/generated/gratitud_origen_cerezas.jpg',
    almasHeroSanacion: '/assets/generated/almas_hero_sanacion.jpg',
    almasPodcastMicrofono: '/assets/generated/almas_podcast_microfono.jpg',
    almasSesionesEspiritual: '/assets/generated/almas_sesiones_espiritual.jpg',
    almasMagiaCirculo: '/assets/generated/almas_magia_circulo.jpg',
  },
  sourcePdf: '/assets/aistudio/Papayo_Christmas_781ce5d0.pdf',
} as const;
