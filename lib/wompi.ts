import { createHash } from 'node:crypto';
import { OrderBagItem } from './commerce';

/**
 * Capa de arquitectura e integración futura para pasarela de pagos Wompi (Colombia).
 * En la etapa actual de catálogo por consulta, los montos están en revisión comercial;
 * esta capa define los contratos exactos para crear la intención de checkout,
 * firmar integridad SHA-256 en servidor y verificar webhooks transaccionales.
 */

export type WompiEnvironment = 'sandbox' | 'production';
export type WompiTransactionStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'DECLINED'
  | 'VOIDED'
  | 'ERROR';

export interface WompiLineItemMetadata {
  productId: string;
  productType: OrderBagItem['productType'];
  title: string;
  presentation: string;
  quantity: number;
  beanFormat?: string;
  grindTechniqueId?: string;
}

export interface WompiCheckoutIntentDraft {
  currency: 'COP';
  reference: string;
  amountInCents: number | null;
  pricingStatus: 'pending_commercial_prices' | 'ready';
  environment: WompiEnvironment;
  redirectUrl: string;
  items: WompiLineItemMetadata[];
  integritySignature?: string;
}

export interface WompiWebhookEventPayload {
  event: 'transaction.updated' | string;
  data: {
    transaction?: {
      id: string;
      status: WompiTransactionStatus;
      reference: string;
      amount_in_cents: number;
      currency: string;
    };
  };
  signature?: {
    properties: string[];
    checksum: string;
  };
  timestamp: number;
}

export function isWompiConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY &&
      process.env.WOMPI_INTEGRITY_SECRET &&
      process.env.WOMPI_EVENTS_SECRET
  );
}

export function buildWompiOrderReference(prefix = 'GC'): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${suffix}`;
}

/**
 * Firma de integridad requerida por Wompi Checkout Widget / Web Checkout:
 * SHA256("<Referencia><MontoEnCentavos><Moneda><SecretoIntegridad>")
 */
export function computeWompiIntegritySignature(params: {
  reference: string;
  amountInCents: number;
  currency: 'COP';
  integritySecret: string;
}): string {
  const raw = `${params.reference}${params.amountInCents}${params.currency}${params.integritySecret}`;
  return createHash('sha256').update(raw, 'utf8').digest('hex');
}

/**
 * Verificación estándar de webhook Wompi según checksum oficial:
 * concatena valores declarados en signature.properties + timestamp + eventsSecret y compara SHA256.
 */
export function verifyWompiWebhookChecksum(
  payload: WompiWebhookEventPayload,
  eventsSecret: string
): boolean {
  const checksum = payload.signature?.checksum;
  const props = payload.signature?.properties;
  if (!checksum || !Array.isArray(props) || props.length === 0 || !eventsSecret) {
    return false;
  }

  const values: string[] = [];
  for (const propPath of props) {
    const segments = propPath.split('.');
    let cursor: unknown = payload.data;
    for (const seg of segments) {
      if (cursor && typeof cursor === 'object' && seg in cursor) {
        cursor = (cursor as Record<string, unknown>)[seg];
      } else {
        cursor = undefined;
        break;
      }
    }
    if (cursor === undefined || cursor === null) return false;
    values.push(String(cursor));
  }

  const concatenated = `${values.join('')}${payload.timestamp}${eventsSecret}`;
  const expected = createHash('sha256').update(concatenated, 'utf8').digest('hex');
  return expected.toLowerCase() === checksum.toLowerCase();
}

export function buildWompiCheckoutDraft(
  items: OrderBagItem[],
  options?: {
    amountInCents?: number | null;
    redirectUrl?: string;
    environment?: WompiEnvironment;
    reference?: string;
  }
): WompiCheckoutIntentDraft {
  const amountInCents = options?.amountInCents ?? null;
  const reference = options?.reference ?? buildWompiOrderReference('GRATITUD');

  return {
    currency: 'COP',
    reference,
    amountInCents,
    pricingStatus: amountInCents && amountInCents > 0 ? 'ready' : 'pending_commercial_prices',
    environment: options?.environment ?? 'sandbox',
    redirectUrl: options?.redirectUrl ?? '/cafes',
    items: items.map((item) => ({
      productId: item.productId,
      productType: item.productType,
      title: item.title,
      presentation: item.presentation,
      quantity: item.quantity,
      beanFormat: item.beanFormat,
      grindTechniqueId: item.grindTechniqueId,
    })),
  };
}
