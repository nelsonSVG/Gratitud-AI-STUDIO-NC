import { randomBytes } from 'node:crypto';
import { database } from '@/lib/db';
import { CLIENT_TOKEN_PATTERN, formatCopFromCents, type KitQuote } from '@/lib/funnel/kit-offer';
import { createNotification } from '@/lib/admin-notifications';

/**
 * Persistencia de pedidos del funnel Kit Navidad.
 *
 * El precio se recalcula en el servidor antes de llegar aquí. Esta capa solo
 * guarda el snapshot de líneas y el contexto de entrega, molienda y pago.
 */

export type KitOrderItem = {
  id: string;
  label: string;
  detail: string;
  quantity: number;
  unitCents: number;
  totalCents: number;
  kind: string;
};

export type KitOrderInput = {
  code?: string;
  quote: KitQuote;
  fulfillment: 'shipping' | 'pickup';
  city: string;
  address: string;
  grindLabel: string;
  upsellGrindLabel?: string;
  upsellQuantity?: number;
  clientToken?: string;
  note?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  paymentMethod: 'whatsapp';
  abVariant?: 'a' | 'b';
  upsellAccepted: boolean;
};

export type KitOrderRecord = {
  id: string;
  code: string;
};

export function generateOrderCode(now = new Date()): string {
  const year = String(now.getFullYear()).slice(-2);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const suffix = randomBytes(3).toString('hex').toUpperCase().slice(0, 4);
  return `KIT-${year}${month}${day}-${suffix}`;
}

export async function createKitOrder(input: KitOrderInput): Promise<KitOrderRecord> {
  const code = input.code ?? generateOrderCode();
  const status = input.paymentMethod === 'whatsapp' ? 'sent' : 'draft';

  const items: KitOrderItem[] = input.quote.lines.map(line => ({
    id: line.id,
    label: line.label,
    detail: line.detail,
    quantity: line.quantity,
    unitCents: line.unitCents,
    totalCents: line.totalCents,
    kind: line.kind,
  }));

  const metadata = {
    source: 'kit-navidad',
    fulfillment: input.fulfillment,
    city: input.city,
    address: input.address,
    grind: input.grindLabel,
    upsellGrind: input.upsellGrindLabel ?? null,
    upsellQuantity: input.upsellQuantity ?? null,
    upsellAccepted: input.upsellAccepted,
    clientToken: input.clientToken ?? null,
    abVariant: input.abVariant ?? null,
    note: input.note?.trim() || null,
  };

  const { rows } = await database().query<{ id: string; code: string }>(
    `insert into shared.orders
       (code, brand, customer_name, customer_phone, customer_email, city, address, items,
        total_cents, status, notes, delivery_method, payment_method, payment_status, metadata)
     values ($1, 'gratitud', $2, $3, $4, $5, $6, $7::jsonb, $8, $9, $10, $11, $12, 'pending', $13::jsonb)
     returning id, code`,
    [
      code,
      input.customerName,
      input.customerPhone,
      input.customerEmail || null,
      input.fulfillment === 'pickup' ? 'Bogotá' : input.city,
      input.address,
      JSON.stringify(items),
      input.quote.totalCents,
      status,
      input.note?.trim() || null,
      input.fulfillment,
      input.paymentMethod,
      JSON.stringify(metadata),
    ],
  );

  const row = rows[0];
  if (!row) throw new Error('No se pudo guardar el pedido');

  try {
    await createNotification({
      brand: 'gratitud',
      kind: 'order.new',
      title: `Nuevo pedido ${row.code}`,
      body: [
        input.customerName,
        formatCopFromCents(input.quote.totalCents),
        input.fulfillment === 'pickup' ? 'Recoge en Gratitud' : `Envío a ${input.city}`,
      ].join(' · '),
      entity: 'order',
      entityId: row.id,
      metadata: {
        code: row.code,
        totalCents: input.quote.totalCents,
        paymentMethod: input.paymentMethod,
        customerName: input.customerName,
        city: input.city,
      },
    });
  } catch {
    // El pedido ya quedó guardado. La notificación es un extra, no un requisito.
  }

  return row;
}

/**
 * Busca un pedido ya creado con el token del navegador. Sirve para que un
 * reintento tras perder la respuesta no cree un duplicado.
 */
export async function findOrderByClientToken(clientToken: string): Promise<KitOrderRecord | null> {
  if (!CLIENT_TOKEN_PATTERN.test(clientToken)) return null;
  const { rows } = await database().query<{ id: string; code: string }>(
    `select id, code
       from shared.orders
      where brand = 'gratitud'
        and metadata->>'clientToken' = $1
      order by created_at desc
      limit 1`,
    [clientToken],
  );
  return rows[0] ?? null;
}

export async function setOrderProviderReference(
  orderId: string,
  provider: string,
  reference: string,
): Promise<void> {
  await database().query(
    `update shared.orders set provider = $2, provider_reference = $3 where id = $1`,
    [orderId, provider, reference],
  );
}

export async function markOrderPaid(provider: string, reference: string): Promise<boolean> {
  const { rowCount } = await database().query(
    `update shared.orders
        set payment_status = 'paid', status = 'confirmed'
      where provider = $1 and provider_reference = $2 and payment_status <> 'paid'`,
    [provider, reference],
  );
  return (rowCount ?? 0) > 0;
}
