/**
 * Mapa centralizado de rutas públicas y dominios de producción.
 * Permite separar ambos sitios sin reescribir enlaces internos.
 */
export const PRODUCTION_DOMAINS = {
  gratitud: 'https://gratitud.shop',
  almas: 'https://almasengratitud.com',
} as const;

export const ROUTES = {
  gratitud: {
    home: '/',
    cafes: '/cafes',
    coffeePdp: (slug: string) => `/cafes/${slug}`,
    catas: '/catas',
    espacio: '/espacio',
    agenda: '/agenda',
    meditationKitProduct: '/productos/meditation-kit',
    meditationKitLanding: '/meditation-kit',
  },
  almas: {
    home: '/almas',
    felipe: '/almas/felipe',
    servicios: '/almas/servicios',
    experiencias: '/almas/experiencias',
    formacion: '/almas/formacion',
    podcast: '/almas/podcast',
    aliadas: '/almas/aliadas',
  },
  admin: {
    home: '/admin',
    catalogo: '/admin/catalogo',
    inventario: '/admin/inventario',
    etiquetas: '/admin/etiquetas',
    mockups: '/admin/mockups',
    branding: '/admin/branding',
    mapa: '/admin/mapa',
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

export const SOCIAL = {
  gratitudInstagram: 'https://www.instagram.com/somosgratitudcoffee/',
  almasInstagram: 'https://www.instagram.com/almasengratitud/',
} as const;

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
  editorial: {
    heroSolarCoffeePhi: '/assets/visual/illustrations/solar-coffee.png',
    heroBuddhaCoffeePhi: '/assets/visual/generated/hero_buddha_coffee_phi.jpg',
    footerLunarMountains: '/assets/visual/illustrations/lunar-mountains.png',
    footerLunarMountainsGold: '/assets/visual/illustrations/lunar-mountains-gold.png',
    footerHolisticHorizonGold: '/assets/visual/generated/footer_holistic_horizon_gold.jpg',
    footerCoffeeBrewOrange: '/assets/visual/generated/footer_coffee_brew_orange.jpg',
    footerCoffeeHarvestOrange: '/assets/visual/generated/footer_coffee_harvest_orange.jpg',
    footerTarotRitualOrange: '/assets/visual/generated/footer_tarot_ritual_orange.jpg',
    footerTarotConstellationGold: '/assets/visual/generated/footer_tarot_constellation_gold.jpg',
    footerAliadasCircleGold: '/assets/visual/generated/footer_aliadas_circle_gold.jpg',
    footerAlmasBowlGold: '/assets/visual/generated/footer_almas_bowl_gold.jpg',
    catasBotanicalBranch: '/assets/visual/illustrations/coffee-branch.png',
    catasCuppingOrange: '/assets/visual/generated/lineart_catas_cupping.jpg',
    catasCuppingWhite: '/assets/visual/generated/lineart_catas_cupping_white.png',
    catasRitualCupOrange: '/assets/visual/generated/catas_ritual_cup_orange.jpg',
    gratitudTarotKitOrange: '/assets/visual/generated/gratitud_tarot_kit_orange.jpg',
    almasSanacionLotusTarot: '/assets/visual/illustrations/almas-lotus-gold.svg',
    almasConstelacionesAstrolabio: '/assets/visual/illustrations/almas-constellation-gold.svg',
    almasSomaticaCuenco: '/assets/visual/illustrations/ritual-altar-gold.svg',
    almasSomaticBreathGold: '/assets/visual/generated/almas_somatic_medallion_gold.jpg',
    almasAliadasGold: '/assets/visual/generated/lineart_almas_aliadas_gold.jpg',
    almasHolisticEmblemGold: '/assets/visual/generated/almas_holistic_emblem_gold.jpg',
    almasTarotConstellationsGold: '/assets/visual/generated/almas_tarot_constellations_gold.jpg',
    almasAliadasCircleGold: '/assets/visual/generated/almas_aliadas_circle_gold.jpg',
    almasSanacionLotusGold: '/assets/visual/generated/almas_sanacion_lotus_gold.jpg',
    almasLimpiezaBowlGold: '/assets/visual/generated/almas_limpieza_bowl_gold.jpg',
    almasConstelacionFamiliaGold: '/assets/visual/generated/almas_constelacion_familia_gold.jpg',
    almasTrabajosEspiritualesGold: '/assets/visual/generated/almas_trabajos_espirituales_gold.jpg',
    lineartMeditationLarge: '/assets/visual/generated/lineart_meditation_large.jpg',
    lineartMeditationLargeGold: '/assets/visual/generated/lineart_meditation_large_gold.jpg',
    lineartAgendaTarot: '/assets/visual/generated/lineart_agenda_tarot.jpg',
    lineartAgendaTarotGold: '/assets/visual/generated/lineart_agenda_tarot_gold.jpg',
    lineartPodcastSoul: '/assets/visual/generated/lineart_podcast_soul.jpg',
    lineartPodcastSoulGold: '/assets/visual/generated/lineart_podcast_soul_gold.jpg',
    lineartAlchemyMagia: '/assets/visual/generated/lineart_alchemy_magia.jpg',
    lineartAlchemyMagiaGold: '/assets/visual/generated/lineart_alchemy_magia_gold.jpg',
    photoCatasPour: '/assets/visual/generated/pro_photo_catas_pour_1x1.jpg',
    photoMeditationKit: '/assets/visual/generated/pro_photo_meditation_kit.jpg',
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
} as const;
