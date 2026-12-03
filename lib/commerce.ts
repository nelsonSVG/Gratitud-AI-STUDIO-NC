import { CoffeeProduct, PublicCoffeeProduct } from './types';
import { buildWhatsAppUrl } from './links';

export type BeanFormat = 'en-grano' | 'molido';

export type GrindTechniqueId =
  | 'v60-origami'
  | 'espresso'
  | 'moka'
  | 'aeropress'
  | 'prensa-francesa'
  | 'cold-brew'
  | 'tradicional';

export interface GrindTechnique {
  id: GrindTechniqueId;
  label: string;
  shortLabel: string;
  coarseness: string;
  extractionNote: string;
}

export const GRIND_TECHNIQUES: GrindTechnique[] = [
  {
    id: 'v60-origami',
    label: 'Métodos filtrados (V60 / Origami / Chemex)',
    shortLabel: 'V60 / Origami',
    coarseness: 'Molienda media',
    extractionNote: 'Resalta claridad aromática, notas florales y acidez limpia en goteo cónico.',
  },
  {
    id: 'espresso',
    label: 'Máquina Espresso',
    shortLabel: 'Espresso',
    coarseness: 'Molienda fina',
    extractionNote: 'Extracción concentrada bajo presión, crema densa y cuerpo estructurado.',
  },
  {
    id: 'moka',
    label: 'Cafetera Italiana (Moka)',
    shortLabel: 'Moka Italiana',
    coarseness: 'Molienda medio-fina',
    extractionNote: 'Balance entre dulzor caramelizado e intensidad aromática para greca italiana.',
  },
  {
    id: 'aeropress',
    label: 'AeroPress',
    shortLabel: 'AeroPress',
    coarseness: 'Molienda medio-fina a media',
    extractionNote: 'Versátil para inmersiones rápidas con cuerpo sedoso y dulzor marcado.',
  },
  {
    id: 'prensa-francesa',
    label: 'Prensa Francesa',
    shortLabel: 'Prensa Francesa',
    coarseness: 'Molienda gruesa',
    extractionNote: 'Inmersión completa que preserva aceites naturales, cacao y textura cremosa.',
  },
  {
    id: 'cold-brew',
    label: 'Cold Brew (Extracción en frío)',
    shortLabel: 'Cold Brew',
    coarseness: 'Molienda extra gruesa',
    extractionNote: 'Infusión lenta en frío (12 a 18 h) con perfil dulce y baja astringencia.',
  },
  {
    id: 'tradicional',
    label: 'Cafetera eléctrica / Filtro tradicional',
    shortLabel: 'Filtro clásico',
    coarseness: 'Molienda media-fina',
    extractionNote: 'Molienda equilibrada para preparación cotidiana en filtro plano o goteo.',
  },
];

export interface CoffeeOrderSelection {
  coffee: Pick<
    CoffeeProduct | PublicCoffeeProduct,
    'id' | 'commercialName' | 'variety' | 'process' | 'presentation' | 'recommendedBag' | 'edition'
  >;
  beanFormat: BeanFormat;
  grindTechniqueId?: GrindTechniqueId;
  quantity: number;
  notes?: string;
}

export interface OrderBagItem {
  lineId: string;
  productType: 'coffee' | 'meditation-kit';
  productId: string;
  title: string;
  subtitle: string;
  presentation: string;
  beanFormat?: BeanFormat;
  grindTechniqueId?: GrindTechniqueId;
  quantity: number;
  notes?: string;
}

export function getGrindTechnique(id?: GrindTechniqueId): GrindTechnique {
  return GRIND_TECHNIQUES.find((t) => t.id === id) ?? GRIND_TECHNIQUES[0];
}

export function formatCoffeeFormatSummary(
  beanFormat: BeanFormat,
  grindTechniqueId?: GrindTechniqueId
): string {
  if (beanFormat === 'en-grano') {
    return 'En grano entero';
  }
  const tech = getGrindTechnique(grindTechniqueId);
  return `Molido para ${tech.label} (${tech.coarseness})`;
}

export function buildOrderLineId(
  productId: string,
  beanFormat?: BeanFormat,
  grindTechniqueId?: GrindTechniqueId
): string {
  if (!beanFormat) return productId;
  if (beanFormat === 'en-grano') return `${productId}::en-grano`;
  return `${productId}::molido::${getGrindTechnique(grindTechniqueId).id}`;
}

export function buildCoffeeOrderWhatsAppMessage(selection: CoffeeOrderSelection): string {
  const qty = Math.max(1, Math.min(50, Math.round(selection.quantity || 1)));
  const unitLabel = qty === 1 ? 'bolsa' : 'bolsas';
  const formatSummary = formatCoffeeFormatSummary(selection.beanFormat, selection.grindTechniqueId);

  const lines = [
    'Hola Felipe, quiero hacer una solicitud en Gratitud Coffee:',
    `- Café: ${selection.coffee.commercialName} (${selection.coffee.variety})`,
    `- Presentación: ${selection.coffee.presentation}`,
    `- Cantidad: ${qty} ${unitLabel}`,
    `- Molienda: ${formatSummary}`,
    `- Referencia interna: ${selection.coffee.id}`,
  ];

  if (selection.notes && selection.notes.trim().length > 0) {
    lines.push(`- Nota adicional: ${selection.notes.trim()}`);
  }

  lines.push('Quedo atento para confirmar valor vigente, disponibilidad y medio de pago / envío.');
  return lines.join('\n');
}

export function buildCoffeeOrderWhatsAppUrl(selection: CoffeeOrderSelection): string {
  return buildWhatsAppUrl(buildCoffeeOrderWhatsAppMessage(selection));
}

export function buildBagOrderWhatsAppMessage(
  items: OrderBagItem[],
  customerNote?: string
): string {
  if (items.length === 0) {
    return 'Hola Felipe, quisiera consultar disponibilidad y asesoría para elegir café en Gratitud Coffee.';
  }

  const lines = [
    'Hola Felipe, quiero confirmar la siguiente selección en Gratitud Coffee:',
    '',
    ...items.map((item, idx) => {
      const formatInfo =
        item.productType === 'coffee' && item.beanFormat
          ? ` | ${formatCoffeeFormatSummary(item.beanFormat, item.grindTechniqueId)}`
          : '';
      const noteInfo = item.notes?.trim() ? ` | Nota: ${item.notes.trim()}` : '';
      return `${idx + 1}. ${item.title} (${item.presentation}) x${item.quantity}${formatInfo}${noteInfo}`;
    }),
  ];

  if (customerNote && customerNote.trim().length > 0) {
    lines.push('', `Observaciones de entrega o consulta: ${customerNote.trim()}`);
  }

  lines.push(
    '',
    'Quedo atento para confirmar disponibilidad, valor total y enlace de pago o coordinación.'
  );

  return lines.join('\n');
}

export function buildBagOrderWhatsAppUrl(items: OrderBagItem[], customerNote?: string): string {
  return buildWhatsAppUrl(buildBagOrderWhatsAppMessage(items, customerNote));
}
