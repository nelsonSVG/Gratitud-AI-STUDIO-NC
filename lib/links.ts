/**
 * Mapa centralizado de rutas públicas y dominios de producción.
 * Permite separar ambos sitios sin reescribir enlaces internos.
 */
export const PRODUCTION_DOMAINS = {
  gratitud: 'https://gratitud.shop',
  almas: 'https://almasengratitud.com',
} as const;

/**
 * Enlaces absolutos entre marcas. Los enlaces relativos no cruzan de dominio:
 * en el dominio de Almas, "/" vuelve a la home de Almas. Usar estos desde la
 * otra marca para que el hipervínculo siempre abra el sitio correcto.
 */
export const CROSS_SITE = {
  gratitud: {
    home: 'https://www.gratitud.shop',
    cafes: 'https://www.gratitud.shop/cafes',
    espacio: 'https://www.gratitud.shop/espacio',
    meditationKitLanding: 'https://www.gratitud.shop/meditation-kit',
  },
  almas: {
    home: 'https://www.almasengratitud.com',
    servicios: 'https://www.almasengratitud.com/servicios',
    experiencias: 'https://www.almasengratitud.com/experiencias',
  },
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
    kitNavidad: '/regalos/kit-navidad',
  },
  almas: {
    home: '/almas',
    sobreMi: '/almas/sobre-mi',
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
    medios: '/admin/medios',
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
    gratitud: '/assets/gratitud/logos/GRATITUD_1_79d495e9.svg',
    etiqueta: '/assets/gratitud/logos/ETIQUETA_LOGO_75b55813.svg',
    almas: '/assets/almas/logos/ALMAS_1_363cccd7.svg',
    simbolo: '/assets/gratitud/logos/SIMBOLO_3_585aa869.svg',
  },
  photos: {
    felipeTarot: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/fotos/FELIPE_TRUJILLO_08614275.jpeg',
    felipePortrait: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/fotos/Felipe_Trujillo_a8cd5d0a.png',
    podcastCard: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/fotos/podcast-felipe-carta.jpg',
    espacioInterior: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/ESPACIO_DE_ESPERIENCIAS_HOLISTICAS_GRATITUD_2bb07f2a.jpeg',
    barraOrigamiWide: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/IMG_1292_e65b1f7b.jpeg',
    estanteriaPosters: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/IMG_1294_f9a02a3e.jpeg',
    rinconTarotVertical: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/IMG_1295_568dfd9f.jpeg',
    salaHolisticaWide: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/IMG_1297_1abff181.jpeg',
    puertaMesas: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/IMG_1299_f029a56a.jpeg',
  },
  flyers: {
    sesiones2027: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/afiches/SESIONES_FELIPE_e257c482.jpeg',
    ritualSolsticio: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/afiches/RITUAL_DEL_SOLSTICIO_245e42b7.jpeg',
  },
  mockups: {
    azul: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/empaques/gratitud_azul_32f18d1f.png',
    transparente: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/empaques/gratitud_transparente_257da25d.png',
    navidad: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/empaques/gratitud_rojo_512a6761.png',
  },
  editorial: {
    heroSolarCoffeePhi: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/solar-coffee.png',
    heroBuddhaCoffeePhi: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/hero_buddha_coffee_phi.jpg',
    footerLunarMountains: '/assets/gratitud/ilustraciones/lunar-mountains.png',
    footerLunarMountainsGold: '/assets/almas/ilustraciones/lunar-mountains-gold.png',
    footerHolisticHorizonGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/footer_holistic_horizon_gold.jpg',
    footerCoffeeBrewOrange: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/footer_coffee_brew_orange.jpg',
    footerCoffeeHarvestOrange: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/footer_coffee_harvest_orange.jpg',
    footerTarotRitualOrange: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/footer_tarot_ritual_orange.jpg',
    footerTarotConstellationGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/footer_tarot_constellation_gold.jpg',
    footerAliadasCircleGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/footer_aliadas_circle_gold.jpg',
    footerAlmasBowlGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/footer_almas_bowl_gold.jpg',
    catasBotanicalBranch: '/assets/gratitud/ilustraciones/coffee-branch.png',
    catasCuppingOrange: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/lineart_catas_cupping.jpg',
    catasCuppingWhite: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/lineart_catas_cupping_white.png',
    catasRitualCupOrange: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/catas_ritual_cup_orange.jpg',
    gratitudTarotKitOrange: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/gratitud_tarot_kit_orange.jpg',
    almasSanacionLotusTarot: '/assets/almas/ilustraciones/almas-lotus-gold.svg',
    almasConstelacionesAstrolabio: '/assets/almas/ilustraciones/almas-constellation-gold.svg',
    almasSomaticaCuenco: '/assets/almas/ilustraciones/ritual-altar-gold.svg',
    almasSomaticBreathGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_somatic_medallion_gold.jpg',
    almasAliadasGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/lineart_almas_aliadas_gold.jpg',
    almasHolisticEmblemGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_holistic_emblem_gold.jpg',
    almasTarotConstellationsGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_tarot_constellations_gold.jpg',
    almasAliadasCircleGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_aliadas_circle_gold.jpg',
    almasSanacionLotusGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_sanacion_lotus_gold.jpg',
    almasLimpiezaBowlGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_limpieza_bowl_gold.jpg',
    almasConstelacionFamiliaGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_constelacion_familia_gold.jpg',
    almasTrabajosEspiritualesGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/almas_trabajos_espirituales_gold.jpg',
    lineartMeditationLarge: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/lineart_meditation_large.jpg',
    lineartMeditationLargeGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/lineart_meditation_large_gold.jpg',
    lineartAgendaTarot: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/ilustraciones/lineart_agenda_tarot.jpg',
    lineartAgendaTarotGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/lineart_agenda_tarot_gold.jpg',
    lineartPodcastSoul: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/lineart_podcast_soul.jpg',
    lineartPodcastSoulGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/lineart_podcast_soul_gold.jpg',
    lineartAlchemyMagia: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/lineart_alchemy_magia.jpg',
    lineartAlchemyMagiaGold: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/ilustraciones/lineart_alchemy_magia_gold.jpg',
    photoCatasPour: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/pro_photo_catas_pour_1x1.jpg',
    photoMeditationKit: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/pro_photo_meditation_kit.jpg',
  },
  kit: {
    hero: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/kit-hero.webp',
    bandeja: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/kit-bandeja.webp',
    abierto: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/kit-abierto.webp',
    altar: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/kit-altar.webp',
    estudio: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/kit-estudio.webp',
    ambiente: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/kit-ambiente.webp',
    cafe: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/kit-item-cafe.webp',
    salvia: '/assets/gratitud/conceptos/kit-item-salvia.webp',
    paloSanto: '/assets/gratitud/conceptos/kit-item-palo-santo.webp',
    cuenco: '/assets/gratitud/conceptos/kit-item-cuenco.webp',
    incienso: '/assets/gratitud/conceptos/kit-item-incienso.webp',
    guia: '/assets/gratitud/conceptos/kit-item-guia.webp',
  },
  generated: {
    gratitudHeroPour: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/gratitud_hero_pour.jpg',
    bagAzul: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/bag_studio_azul.jpg',
    bagTransparente: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/bag_studio_transparente.jpg',
    bagNavidad: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/bag_studio_navidad.jpg',
    gratitudCatasRegalo: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/gratitud_catas_regalo.jpg',
    gratitudMeditationKit: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/gratitud_meditation_kit.jpg',
    gratitudOrigenCerezas: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/conceptos/gratitud_origen_cerezas.jpg',
    almasHeroSanacion: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/conceptos/almas_hero_sanacion.jpg',
    almasPodcastMicrofono: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/conceptos/almas_podcast_microfono.jpg',
    almasSesionesEspiritual: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/conceptos/almas_sesiones_espiritual.jpg',
    almasMagiaCirculo: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/conceptos/almas_magia_circulo.jpg',
  },
} as const;
