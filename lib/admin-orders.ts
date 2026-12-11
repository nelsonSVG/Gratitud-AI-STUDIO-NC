import { database } from '@/lib/db';

/**
 * Lectura de pedidos y leads para el panel.
 *
 * El checkout guarda el snapshot exacto. Aquí solo se lee y se prepara para la
 * vista, sin recalcular precios.
 */

export type AdminOrderItem = {
  id: string;
  label: string;
  detail: string;
  quantity: number;
  unitCents: number;
  totalCents: number;
  kind: string;
};

export type AdminOrder = {
  id: string;
  code: string;
  created_at: string;
  customer_name: string | null;
  customer_phone: string | null;
  customer_email: string | null;
  city: string | null;
  address: string | null;
  delivery_method: 'shipping' | 'pickup' | null;
  payment_method: string | null;
  payment_status: string;
  status: string;
  total_cents: number | null;
  items: AdminOrderItem[];
  notes: string | null;
  metadata: Record<string, unknown>;
  customer_document_type: string | null;
  customer_document: string | null;
  department: string | null;
  neighborhood: string | null;
  reference: string | null;
  carrier: string | null;
  tracking_number: string | null;
  guide_url: string | null;
};

type OrderRow = Omit<AdminOrder, 'items' | 'metadata' | 'delivery_method' | 'payment_method'> & {
  items: unknown;
  metadata: unknown;
  delivery_method: string | null;
  payment_method: string | null;
};

function mapOrder(row: OrderRow): AdminOrder {
  return {
    ...row,
    delivery_method: row.delivery_method === 'pickup' ? 'pickup' : row.delivery_method === 'shipping' ? 'shipping' : null,
    payment_method: typeof row.payment_method === 'string' ? row.payment_method : null,
    items: Array.isArray(row.items) ? row.items as AdminOrderItem[] : [],
    metadata: row.metadata && typeof row.metadata === 'object' ? row.metadata as Record<string, unknown> : {},
  };
}

const ORDER_COLUMNS = `id::text, code, created_at::text,
  customer_name, customer_phone, customer_email, city, address,
  delivery_method, payment_method, payment_status, status, total_cents,
  items, notes, metadata, customer_document_type, customer_document,
  department, neighborhood, reference, carrier, tracking_number, guide_url`;

export async function listOrders(limit = 200): Promise<AdminOrder[]> {
  const { rows } = await database().query<OrderRow>(
    `select ${ORDER_COLUMNS}
       from shared.orders
      where brand = 'gratitud'
      order by created_at desc
      limit $1`,
    [Math.max(1, Math.min(limit, 500))],
  );
  return rows.map(mapOrder);
}

export async function getOrder(id: string): Promise<AdminOrder | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { rows } = await database().query<OrderRow>(
    `select ${ORDER_COLUMNS}
       from shared.orders
      where id = $1 and brand = 'gratitud'
      limit 1`,
    [id],
  );
  return rows[0] ? mapOrder(rows[0]) : null;
}

export type OrderCounts = {
  new: number;
  confirmed: number;
  shipped: number;
  delivered: number;
  cancelled: number;
  paid: number;
  today: number;
  total: number;
};

export async function orderCounts(): Promise<OrderCounts> {
  const { rows } = await database().query<OrderCounts>(
    `select
       count(*) filter (where status = 'sent')::int as new,
       count(*) filter (where status = 'confirmed')::int as confirmed,
       count(*) filter (where status = 'shipped')::int as shipped,
       count(*) filter (where status = 'delivered')::int as delivered,
       count(*) filter (where status = 'cancelled')::int as cancelled,
       count(*) filter (where payment_status = 'paid')::int as paid,
       count(*) filter (where created_at >= date_trunc('day', now() at time zone 'America/Bogota'))::int as today,
       count(*)::int as total
     from shared.orders
     where brand = 'gratitud'`,
  );
  return rows[0] ?? { new: 0, confirmed: 0, shipped: 0, delivered: 0, cancelled: 0, paid: 0, today: 0, total: 0 };
}

export type AdminLead = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  consent: boolean;
  source: string | null;
  context: Record<string, unknown>;
  created_at: string;
};

type LeadRow = Omit<AdminLead, 'context'> & { context: unknown };

export async function listGratitudLeads(limit = 200): Promise<AdminLead[]> {
  const { rows } = await database().query<LeadRow>(
    `select id::text, name, email, phone, consent, source, context, created_at::text
       from shared.leads
      where brand = 'gratitud'
      order by created_at desc
      limit $1`,
    [Math.max(1, Math.min(limit, 500))],
  );
  return rows.map(row => ({
    ...row,
    context: row.context && typeof row.context === 'object' ? row.context as Record<string, unknown> : {},
  }));
}

export async function arcanoLeadCount(): Promise<number> {
  try {
    const { rows } = await database().query<{ count: number }>(
      `select count(*)::int as count from leads_arcano`,
    );
    return rows[0]?.count ?? 0;
  } catch {
    return 0;
  }
}

export type AdminOverview = {
  counts: OrderCounts;
  latest: AdminOrder[];
  unread: number;
};

export async function adminOverview(): Promise<AdminOverview> {
  const [counts, latest] = await Promise.all([
    orderCounts(),
    database().query<OrderRow>(
      `select ${ORDER_COLUMNS}
         from shared.orders
        where brand = 'gratitud' and status = 'sent'
        order by created_at desc
        limit 3`,
    ),
  ]);
  return { counts, latest: latest.rows.map(mapOrder), unread: 0 };
}
