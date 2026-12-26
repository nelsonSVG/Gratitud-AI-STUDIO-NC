/**
 * Oferta: Kit Navidad.
 *
 * Precio único de campaña. No se publican precios por separado de la máquina
 * ni de la bolsa, por decisión del negocio. Cualquier cambio de precio se hace
 * aquí y en ningún otro lugar.
 *
 * Escasez honesta: `unitsLeft` y `lastOrderDate` solo se llenan con datos
 * reales. Mientras estén en null, la página muestra "mientras dure la
 * temporada" y no inventa contadores ni fechas.
 *
 * Pendientes comerciales registrados en handoff/README.md: garantía y marca de
 * la máquina, transportadora con recaudo contra entrega, precio de la bolsa
 * suelta para activar order bumps.
 */

export const KIT_NAVIDAD = {
  id: 'kit-navidad',
  name: 'Kit Navidad',
  edition: 'Edición 2026',
  slug: 'kit-navidad',
  route: '/regalos/kit-navidad',
  priceCents: 19_990_000,
  currency: 'COP',
  /** Precio de lanzamiento anterior. Solo para responder dudas, no se publica. */
  previousPriceCents: 18_500_000,
  campaign: {
    badge: 'Kit Navidad · Edición 2026',
    urgency: 'Mientras dure la temporada',
    /** Fecha límite de pedidos, en ISO. Confirmar con Felipe antes de activar. */
    lastOrderDate: null as string | null,
    /** Unidades reales disponibles. Solo desde inventario verificado. */
    unitsLeft: null as number | null,
  },
  coffee: {
    name: 'Blend Ancestros',
    presentation: '250 g',
    variety: 'Natural Pink Bourbon · Natural Caturra',
    process: '60 h Mossto Anaerobic · Thermalshock',
    notes: ['Cuerpo cremoso', 'Cereza', 'Uva', 'Chocolate'],
  },
  includes: [
    {
      id: 'machine',
      title: '1 máquina de espresso portátil',
      detail:
        'Cuerpo negro mate, depósito transparente y carga por USB-C. Extrae espresso donde estés.',
      image: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/espresso-portatil.webp',
      alt: 'Máquina de espresso portátil negra con depósito transparente y puerto USB-C',
    },
    {
      id: 'coffee',
      title: '1 bolsa de café de 250 g',
      detail:
        'Blend Ancestros: Natural Pink Bourbon y Natural Caturra, 60 h Mossto Anaerobic y Thermalshock. Va incluido en el precio del kit, no se cobra aparte.',
      image: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/ancestros-250g.webp',
      alt: 'Bolsa transparente de 250 gramos del blend Ancestros con etiqueta de Gratitud Coffee',
    },
  ],
  uses: [
    {
      id: 'work',
      icon: 'work' as const,
      pictogram: 'work' as const,
      title: 'Llévalo al trabajo',
      detail: 'Un espresso real en la oficina, sin depender de la máquina de la cocina.',
    },
    {
      id: 'travel',
      icon: 'travel' as const,
      pictogram: 'travel' as const,
      title: 'Llévalo de viaje',
      detail: 'Cabe en el morral y funciona donde haya un enchufe o batería portátil.',
    },
    {
      id: 'gift',
      icon: 'gift' as const,
      pictogram: 'gift' as const,
      title: 'Regala experiencias',
      detail: 'Un regalo que se usa todos los días, no uno que se guarda en un cajón.',
    },
  ],
  steps: [
    {
      title: 'Prepara el café',
      detail:
        'Muele fino en casa o pide tu café ya molido para la máquina. Si lo pides molido, sáltate este paso.',
      optional: true,
    },
    {
      title: 'Carga la máquina',
      detail: 'Agrega el café en la cámara y llena el depósito de agua.',
    },
    {
      title: 'Extrae y sirve',
      detail: 'Enciende el equipo y extrae directo en la taza. Consulta el manual para la primera carga.',
    },
  ],
  faqs: [
    {
      question: '¿La taza está incluida?',
      answer:
        'No. La taza de las fotos es de ambientación. El kit trae la máquina de espresso portátil y la bolsa de 250 g. Tampoco incluye cuchara, molino ni balanza.',
    },
    {
      question: '¿El envío está incluido?',
      answer:
        'No. El envío se paga contra entrega y el valor depende de tu ciudad. También puedes recoger en Gratitud Coffee, Cra. 82 #23D-23, Modelia, Bogotá, sin costo.',
    },
    {
      question: '¿Puedo pedirlo con otro café?',
      answer:
        'Sí. El precio publicado es del kit completo e incluye el blend Ancestros. Si quieres otro café del catálogo, escríbenos por WhatsApp y te cotizamos la diferencia.',
    },
    {
      question: '¿El café viene en grano o molido?',
      answer:
        'Elige al pedir. En grano si tienes molino, o molido para espresso portátil si prefieres abrir y usar.',
    },
    {
      question: '¿Cómo pago?',
      answer:
        'Contra entrega o transferencia. Confirmamos el pedido por WhatsApp antes de despachar y te enviamos el resumen con el valor del envío.',
    },
    {
      question: '¿Tiene garantía la máquina?',
      answer:
        'Estamos confirmando las condiciones de garantía con el proveedor. Te las compartimos por WhatsApp antes de cerrar el pedido.',
    },
    {
      question: '¿Sirve para leche?',
      answer:
        'La máquina extrae espresso. Para bebidas con leche necesitas espumar aparte, con vaporizador o prensa francesa.',
    },
  ],
  shippingNote:
    'Envío contra entrega a toda Colombia. El valor lo pagas al recibir y depende de tu ciudad. Recogida sin costo en Gratitud Coffee, Cra. 82 #23D-23, Modelia, Bogotá.',
  whatsappContext:
    'Hola, quiero pedir el Kit Navidad. Entiendo que incluye la máquina de espresso portátil y el Blend Ancestros de 250 g, y que la taza no está incluida.',
} as const;

export type KitNavidad = typeof KIT_NAVIDAD;

export interface CampaignUrgency {
  urgency: string;
  lastOrderDate?: string | null;
  unitsLeft?: number | null;
}

/**
 * Devuelve la línea de urgencia más fuerte que sea verdadera.
 * Nunca inventa stock ni fechas: si no hay dato confirmado, usa la temporada.
 */
export function getScarcityLine(campaign: CampaignUrgency = KIT_NAVIDAD.campaign): string {
  if (typeof campaign.unitsLeft === 'number' && campaign.unitsLeft > 0 && campaign.unitsLeft <= 12) {
    return campaign.unitsLeft === 1 ? 'Queda 1 kit' : `Quedan ${campaign.unitsLeft} kits`;
  }

  if (campaign.lastOrderDate) {
    const date = new Date(`${campaign.lastOrderDate}T12:00:00-05:00`);
    const formatted = date.toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'long',
      timeZone: 'America/Bogota',
    });
    return `Pídelo antes del ${formatted}`;
  }

  return campaign.urgency;
}

export function formatCop(cents: number): string {
  const pesos = Math.round(cents / 100);
  return `$${pesos.toLocaleString('es-CO')}`;
}

export function formatCopSpoken(cents: number): string {
  const pesos = Math.round(cents / 100);
  return `${pesos.toLocaleString('es-CO')} pesos colombianos`;
}

export const GRIND_OPTIONS = [
  { id: 'grano', label: 'En grano', detail: 'Para moler en casa al momento de preparar.' },
  {
    id: 'espresso',
    label: 'Molido para espresso portátil',
    detail: 'Listo para cargar la máquina. Sin costo adicional.',
  },
] as const;

export type GrindOptionId = (typeof GRIND_OPTIONS)[number]['id'];

export type FulfillmentMethod = 'shipping' | 'pickup';

/**
 * Order bump de la oferta de temporada.
 *
 * El precio debe coincidir con la variante publicada de Ancestros 250 g en el
 * catálogo. Si cambia el precio del café, actualizar ambos.
 */
export const KIT_BUMP = {
  id: 'ancestros-extra',
  label: 'Otra bolsa de Ancestros 250 g',
  detail: 'La misma que viene en el kit, para que no se acabe tan rápido. No cambia la molienda del kit.',
  priceCents: 4_500_000,
  maxPerOrder: 1,
} as const;

export interface KitOrderDraft {
  quantity: number;
  grind: GrindOptionId;
  fulfillment: FulfillmentMethod;
  city?: string;
  address?: string;
  /** Order bump aceptado explícitamente. Nunca viene activo por defecto. */
  extraBag?: boolean;
}

export function kitOrderTotalCents(draft: Pick<KitOrderDraft, 'quantity' | 'extraBag'>): number {
  const quantity = Math.max(1, Math.min(10, Math.round(draft.quantity || 1)));
  return KIT_NAVIDAD.priceCents * quantity + (draft.extraBag ? KIT_BUMP.priceCents : 0);
}

export function buildKitOrderMessage(draft: KitOrderDraft): string {
  const grind = GRIND_OPTIONS.find((option) => option.id === draft.grind)?.label ?? 'En grano';
  const pickup = draft.fulfillment === 'pickup';
  const lines = [
    KIT_NAVIDAD.whatsappContext,
    '',
    `Cantidad: ${draft.quantity}`,
    `Café: ${grind}`,
    `Entrega: ${pickup ? 'Recogida en Gratitud Coffee' : 'Envío a domicilio'}`,
  ];

  if (draft.extraBag) {
    lines.push(`Adicional: ${KIT_BUMP.label} (+${formatCop(KIT_BUMP.priceCents)})`);
  }

  lines.push(`Total de productos: ${formatCop(kitOrderTotalCents(draft))}`);

  if (pickup) {
    lines.push('Lugar: Cra. 82 #23D-23, Modelia, Bogotá');
  } else {
    if (draft.city?.trim()) lines.push(`Ciudad: ${draft.city.trim()}`);
    if (draft.address?.trim()) lines.push(`Dirección: ${draft.address.trim()}`);
  }

  lines.push(
    '',
    pickup
      ? '¿Me confirman qué día y en qué horario puedo pasar por él? Entiendo que el pago se acuerda al recoger el kit.'
      : 'Entiendo que el envío se paga contra entrega.',
  );
  return lines.join('\n');
}
