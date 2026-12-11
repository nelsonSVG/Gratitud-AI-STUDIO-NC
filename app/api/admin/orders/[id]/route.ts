import { getSession } from '@/lib/almas/session';
import { database } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const STATUS_ACTIONS: Record<string, { status: string; stamp: string | null }> = {
  confirm: { status: 'confirmed', stamp: 'confirmed_at' },
  ship: { status: 'shipped', stamp: 'shipped_at' },
  deliver: { status: 'delivered', stamp: 'delivered_at' },
  cancel: { status: 'cancelled', stamp: null },
};
const TEXT_FIELDS = [
  'customer_document_type',
  'customer_document',
  'department',
  'neighborhood',
  'reference',
  'carrier',
  'tracking_number',
  'guide_url',
  'city',
  'address',
] as const;
const DOCUMENT_TYPES = new Set(['CC', 'NIT', 'CE', 'PA']);

async function authorized() {
  const user = await getSession();
  if (!user) return { error: Response.json({ error: 'No autorizado.' }, { status: 401 }) };
  if (!['owner', 'admin'].includes(user.role)) {
    return { error: Response.json({ error: 'Sin permisos.' }, { status: 403 }) };
  }
  return { user };
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const access = await authorized();
  if (access.error) return access.error;

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return Response.json({ error: 'Pedido no válido.' }, { status: 400 });
  }

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Origen no permitido.' }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(await request.text());
    if (!parsed || typeof parsed !== 'object') throw new Error('bad');
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: 'Solicitud no válida.' }, { status: 400 });
  }

  const sets: string[] = [];
  const values: unknown[] = [];

  const action = typeof body.action === 'string' ? body.action : null;
  if (action && action !== 'paid') {
    const transition = STATUS_ACTIONS[action];
    if (!transition) return Response.json({ error: 'Acción no válida.' }, { status: 400 });
    sets.push(`status = $${values.length + 1}`);
    values.push(transition.status);
    if (transition.stamp) {
      sets.push(`${transition.stamp} = now()`);
    }
  }
  if (action === 'paid') {
    sets.push(`payment_status = 'paid'`);
  }

  const fields = (body.fields && typeof body.fields === 'object' ? body.fields : {}) as Record<string, unknown>;
  for (const field of TEXT_FIELDS) {
    if (!(field in fields)) continue;
    const raw = fields[field];
    if (raw !== null && typeof raw !== 'string') continue;
    const value = raw === null ? null : raw.trim().slice(0, field === 'guide_url' ? 500 : 200);
    if (field === 'customer_document_type' && value && !DOCUMENT_TYPES.has(value)) continue;
    sets.push(`${field} = $${values.length + 1}`);
    values.push(value || null);
  }

  if (sets.length === 0) {
    return Response.json({ error: 'Nada para actualizar.' }, { status: 400 });
  }

  values.push(id);
  const { rowCount } = await database().query(
    `update shared.orders set ${sets.join(', ')} where id = $${values.length}`,
    values,
  );

  if (!rowCount) return Response.json({ error: 'Pedido no encontrado.' }, { status: 404 });
  return Response.json({ ok: true });
}
