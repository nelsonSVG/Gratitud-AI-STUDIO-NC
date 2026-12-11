import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminOrdersView } from '@/components/admin/AdminOrdersView';
import { getSession } from '@/lib/almas/session';
import {
  arcanoLeadCount,
  listGratitudLeads,
  listOrders,
  orderCounts,
  type AdminLead,
  type AdminOrder,
  type OrderCounts,
} from '@/lib/admin-orders';

export const dynamic = 'force-dynamic';

const EMPTY_COUNTS: OrderCounts = {
  new: 0,
  confirmed: 0,
  shipped: 0,
  delivered: 0,
  cancelled: 0,
  paid: 0,
  today: 0,
  total: 0,
};

export default async function AdminOrdersPage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin'].includes(user.role)) redirect('/admin');

  let orders: AdminOrder[] = [];
  let counts: OrderCounts = EMPTY_COUNTS;
  let leads: AdminLead[] = [];
  let arcano = 0;
  let unavailable = false;

  try {
    [orders, counts, leads, arcano] = await Promise.all([
      listOrders(),
      orderCounts(),
      listGratitudLeads(),
      arcanoLeadCount(),
    ]);
  } catch {
    unavailable = true;
  }

  return (
    <AdminShell
      title="Pedidos"
      subtitle="Pedidos por WhatsApp, datos de despacho y leads en un solo lugar."
    >
      {unavailable && (
        <p role="alert" className="mb-4 rounded-xl border border-[#F0C4B8] bg-[#FDF1ED] px-4 py-3 text-sm text-[#9D2900]">
          No se pudieron cargar los pedidos en este momento. Intenta de nuevo en un momento.
        </p>
      )}
      <AdminOrdersView
        orders={orders}
        counts={counts}
        leads={leads}
        arcanoCount={arcano}
      />
    </AdminShell>
  );
}
