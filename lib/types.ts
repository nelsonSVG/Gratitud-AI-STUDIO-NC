export type BrandId = 'gratitud' | 'almas';

export type BagFinish = 'azul-petroleo' | 'transparente' | 'navidad-rojo';

export type InventoryStatus =
  | 'pendiente_registrar'
  | 'disponible'
  | 'agotado'
  | 'edicion_limitada'
  | 'en_revision';

export type LabelTemplateStyle =
  | 'editorial'
  | 'hidro-honey'
  | 'competencia'
  | 'christmas'
  | 'decaf';

export interface InternalCoffeeSource {
  creator: string;
  farm: string;
  pdfPage: number;
  pdfFile: string;
}

export interface CoffeeProduct {
  id: string;
  /** Nombre comercial en la etiqueta (ej. SAMSARA, DHARMA, Papayo) */
  commercialName: string;
  /** Variedad botánica o mezcla (ej. Ombligón, Geisha, Blend) */
  variety: string;
  /** Proceso de beneficio y fermentación */
  process: string;
  /** Edición comercial si aplica (ej. Christmas Edition, Limited Edition · Café de Competencia, Decaf) */
  edition?: string;
  /** Presentación / peso neto (ej. 250g, 150g) */
  presentation: string;
  /** Notas sensoriales documentadas en el PDF */
  tastingNotes: string;
  /** Región documentada en el PDF */
  region?: string;
  /** País documentado en el PDF */
  country?: string;
  /** Estilo visual base de la etiqueta */
  templateStyle: LabelTemplateStyle;
  /** Empaque recomendado para mockup de estudio */
  recommendedBag: BagFinish;
  /** Estado de inventario en prototipo (null = pendiente de registrar) */
  stockUnits: number | null;
  inventoryStatus: InventoryStatus;
  /** Precio confirmado o pendiente */
  priceLabel: string;
  /** Si pertenece a un grupo de posible duplicado para revisión (Pentacle / Ombligón Decaf) */
  duplicateReviewGroup?: string;
  duplicateReviewNote?: string;
  /** Indica si fue creado como borrador dentro del prototipo admin */
  isDraft?: boolean;
  /** Metadatos estrictamente internos provenientes del PDF (nunca renderizar en salidas públicas) */
  internalSourceOnly?: InternalCoffeeSource;
}

export interface PublicCoffeeProduct extends Omit<CoffeeProduct, 'internalSourceOnly'> {}

export interface MeditationKitProduct {
  id: 'meditation-kit';
  brandOwner: BrandId;
  name: string;
  subtitle: string;
  commercialStatus: string;
  priceStatus: string;
  availabilityStatus: string;
  shippingStatus: string;
  contents: string[];
  usageSteps: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  ctaLabel: string;
  whatsappContext: string;
}

export type HolisticMotifId =
  | 'sun'
  | 'moon'
  | 'lotus'
  | 'tarot'
  | 'constellation'
  | 'sacred-circle'
  | 'spiral';

export interface AlmasService {
  id: string;
  name: string;
  shortDescription: string;
  modalityNote: string;
  priceStatus: string;
  durationStatus: string;
  whatsappContext: string;
  featuredIn2027Cycle?: boolean;
  motifId?: HolisticMotifId;
}

export interface SharedEvent {
  id: string;
  title: string;
  subtitle: string;
  organizerBrand: BrandId;
  organizerLabel: string;
  venueLabel: string;
  venueStatus: 'por_confirmar' | 'confirmado';
  dateTimeLabel: string;
  dateShortDay?: string;
  dateShortMonth?: string;
  imagePath?: string;
  yearStatus: string;
  priceLabel: string;
  capacityLabel: string;
  conditionsNote: string;
  status: 'por_confirmar' | 'proximamente';
  ctaLabel: string;
  whatsappContext: string;
  description: string;
}

export interface TrainingModuleDetail {
  number: string;
  title: string;
  summary: string;
  focus: string;
}

export interface TrainingProgram {
  id: string;
  brandOwner: BrandId;
  title: string;
  subtitle: string;
  modulesCount: number;
  format: string;
  nextDateStatus: string;
  destinationStatus: string;
  summary: string;
  modulesOverview: string[];
  moduleDetails?: TrainingModuleDetail[];
  classMoments?: { step: string; title: string; detail: string }[];
  courseFaqs?: { question: string; answer: string }[];
  ctaLabel: string;
  whatsappContext: string;
}

export interface TastingModality {
  id: 'personal' | 'regalo' | 'familia' | 'empresa';
  title: string;
  audience: string;
  description: string;
  suggestedFormat: string;
}

export interface LabelConfig {
  id: string;
  linkedCoffeeId?: string;
  commercialReference: string;
  variety: string;
  process: string;
  edition: string;
  notes: string;
  region: string;
  country: string;
  weight: string;
  language: 'es' | 'en';
  templateStyle: LabelTemplateStyle;
  widthMm: number;
  heightMm: number;
}

export interface PendingDataItem {
  area: 'Gratitud Coffee' | 'Almas en Gratitud' | 'Catálogo & Operación';
  item: string;
  reason: string;
}

export interface PhotoInventoryItem {
  id: string;
  category: 'original_aportado' | 'referencia_flyer' | 'placeholder_necesario';
  title: string;
  usage: string;
  assetPath?: string;
  notes: string;
}
