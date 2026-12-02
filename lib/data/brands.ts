import { BrandId, PendingDataItem, PhotoInventoryItem } from '../types';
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
    tagline: 'Café para encontrarnos',
    locationLabel: 'Modelia, Bogotá',
    productionDomain: 'gratitud.shop',
    logoPath: ASSETS.logos.gratitud,
    accentColor: '#FF6100',
    accentAccessible: '#C24600',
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
    'Teólogo, Magíster en Filosofía Contemporánea con Estudios Doctorales en Filosofía',
  roleSummary:
    'Anfitrión de un espacio de reflexión, acompañamiento espiritual y diálogo simbólico en Almas en Gratitud.',
  disclaimer:
    'Las prácticas de acompañamiento espiritual, tarot evolutivo, constelaciones y limpiezas energéticas ofrecen un espacio de reflexión personal y bienestar contemplativo; no sustituyen atención médica, psicológica o sanitaria profesional.',
};

export const PENDING_DATA_LIST: PendingDataItem[] = [
  {
    area: 'Gratitud Coffee',
    item: 'Dirección exacta, teléfono de tienda y horarios de atención en Modelia, Bogotá',
    reason: 'No inventar datos operativos ni dirección sin confirmación.',
  },
  {
    area: 'Gratitud Coffee',
    item: 'Precios definitivos, inventario real por referencia y catálogo final de venta',
    reason: 'Todos los cafés figuran como ejemplos del PDF y con stock "Pendiente de registrar".',
  },
  {
    area: 'Gratitud Coffee',
    item: 'Revisión de duplicidad entre Pentacle (pág. 8) y Ombligón Decaf (pág. 17)',
    reason: 'Marcados para revisión sin duplicar stock automáticamente.',
  },
  {
    area: 'Gratitud Coffee',
    item: 'Validación comercial del Meditation Kit (precio, existencias, envío y garantía)',
    reason: 'Contenido documentado del prototipo anterior, pendiente de aprobación comercial.',
  },
  {
    area: 'Gratitud Coffee',
    item: 'Condiciones de cotización institucional y solicitudes internacionales',
    reason: 'Se presentan exclusivamente como solicitud de cotización, sin exportación garantizada.',
  },
  {
    area: 'Almas en Gratitud',
    item: 'Tarifas, duración exacta y disponibilidad de sesiones individuales',
    reason: 'El prototipo no fija precios ni promete resultados clínicos o terapéuticos.',
  },
  {
    area: 'Almas en Gratitud',
    item: 'Próxima fecha y plataforma/destino definitivo de Magia I',
    reason: 'Curso confirmado en formato 8 módulos en vivo por Zoom; fechas y destino pendientes.',
  },
  {
    area: 'Almas en Gratitud',
    item: 'Año confirmado, lugar exacto y condiciones finales del Ritual del Solsticio de Invierno',
    reason: 'Datos tomados del flyer referencial; año, sede y condiciones permanecen por confirmar.',
  },
  {
    area: 'Almas en Gratitud',
    item: 'Episodios y enlaces de audio del Podcast',
    reason: 'Sin episodios aportados; se presenta estado vacío cuidado.',
  },
  {
    area: 'Catálogo & Operación',
    item: 'Ancestral Brews Experience',
    reason: 'Ancestral Brews figura únicamente como actividad "Próximamente", sin detalle operativo confirmado.',
  },
];

export const PHOTO_INVENTORY: PhotoInventoryItem[] = [
  {
    id: 'orig-logos',
    category: 'original_aportado',
    title: 'Logotipos oficiales SVG (Gratitud Coffee, Almas en Gratitud y Símbolo φ)',
    usage: 'Encabezados, etiquetas SVG, pies de marca e índice de revisión',
    assetPath: ASSETS.logos.gratitud,
    notes: 'Originales vectoriales aportados; respetados sin redibujo.',
  },
  {
    id: 'orig-official-mockups',
    category: 'original_aportado',
    title: '3 Mockups oficiales de empaque PNG transparentes (azul petróleo, transparente y rojo Navidad)',
    usage: 'Catálogo público, Home de Gratitud Coffee y compositor automático PNG 1426 × 1103 en /demo/admin/mockups',
    assetPath: ASSETS.mockups.azul,
    notes: 'Mapeo proyectivo automático de etiquetas sanitizadas sobre la tarjeta blanca; el empaque rojo se restringe únicamente a ediciones de Navidad.',
  },
  {
    id: 'orig-felipe-tarot',
    category: 'original_aportado',
    title: 'Retrato de Felipe Trujillo con carta de Tarot (El Juicio XX)',
    usage: 'Home y biografía de Almas en Gratitud',
    assetPath: ASSETS.photos.felipeTarot,
    notes: 'Fotografía real aportada.',
  },
  {
    id: 'orig-felipe-cutout',
    category: 'original_aportado',
    title: 'Retrato de Felipe Trujillo con gafas y mala',
    usage: 'Página Trayectoria (/demo/almas/felipe)',
    assetPath: ASSETS.photos.felipePortrait,
    notes: 'Recorte fotográfico real aportado.',
  },
  {
    id: 'orig-espacio',
    category: 'original_aportado',
    title: 'Interior del Espacio de Experiencias Holísticas en Gratitud Coffee',
    usage: 'Agenda de experiencias y vínculo espacial en Almas en Gratitud',
    assetPath: ASSETS.photos.espacioInterior,
    notes: 'Fotografía real del espacio físico aportada.',
  },
  {
    id: 'orig-venue-real-photos',
    category: 'original_aportado',
    title: 'Serie real del local en Modelia tomada por Felipe Trujillo (barra Origami, pared de extracción, mesas y sala holística)',
    usage: 'Página /demo/gratitud/espacio, vista previa del espacio en /demo/gratitud y tarjeta espacial en /demo/almas',
    assetPath: ASSETS.photos.barraOrigamiWide,
    notes: '5 tomas reales seleccionadas (IMG_1292, 1294, 1295, 1297 y 1299). Se excluye IMG_1293 en público porque muestra etiquetas con CREATOR/FARM legibles.',
  },
  {
    id: 'ref-flyers',
    category: 'referencia_flyer',
    title: 'Flyers de referencia (Sesiones 2027 y Ritual del Solsticio de Invierno)',
    usage: 'Referencia de atmósfera cromática nocturna y verificación de textos base',
    assetPath: ASSETS.flyers.sesiones2027,
    notes: 'Uso estrictamente referencial; no copiados como composición completa.',
  },
  {
    id: 'ref-bags-iphone',
    category: 'referencia_flyer',
    title: 'Fotografías iPhone de bolsas azul petróleo, transparente y roja navideña',
    usage: 'Archivo físico interno en /demo/admin/mockups (contienen textos CREATOR/FARM antiguos)',
    assetPath: ASSETS.photos.bagAzulRef,
    notes: 'No se publican en la tienda pública porque incluyen datos de proveedor retirados del catálogo.',
  },
  {
    id: 'gen-gratitud-editorial',
    category: 'original_aportado',
    title: 'Fotografía editorial generada para Gratitud Coffee (hero, catas, origen y Meditation Kit)',
    usage: 'Vistas públicas de /demo/gratitud, catas y Meditation Kit (complementa las fotos reales de barra y salón)',
    assetPath: ASSETS.generated.gratitudHeroPour,
    notes: 'Generado con Nano Banana; puede sustituirse en producción por sesión de producto en tienda.',
  },
  {
    id: 'gen-almas-editorial',
    category: 'original_aportado',
    title: 'Fotografía editorial generada para Almas en Gratitud (hero, sesiones, Magia I y podcast)',
    usage: 'Portada de Almas, servicios, formación Magia I y estado vacío editorial de podcast',
    assetPath: ASSETS.generated.almasHeroSanacion,
    notes: 'Complementa los retratos reales de Felipe Trujillo y la sala holística real.',
  },
  {
    id: 'ph-sesion-real-final',
    category: 'placeholder_necesario',
    title: 'Bodegón real del Meditation Kit y detalles de producto en tienda',
    usage: 'Reemplazo opcional de bodegones generados cuando se apruebe el empaque comercial del kit',
    notes: 'Los espacios físicos ya cuentan con fotografía real de Felipe Trujillo.',
  },
];
