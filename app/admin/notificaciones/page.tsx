import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { NotificationsList } from '@/components/admin/NotificationsList';
import { getSession } from '@/lib/almas/session';
import { listAdminNotifications, type AdminNotification } from '@/lib/admin-notifications';

export const dynamic = 'force-dynamic';

export default async function AdminNotificationsPage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin'].includes(user.role)) redirect('/admin');

  let items: AdminNotification[] = [];
  try {
    items = await listAdminNotifications(100);
  } catch {
    items = [];
  }
  const unread = items.filter(item => !item.read_at).length;

  return (
    <AdminShell
      title="Notificaciones"
      subtitle="Lo que pasó en el negocio, contado por Gracia. Cada pedido nuevo deja un aviso aquí."
    >
      <NotificationsList items={items} unread={unread} />
    </AdminShell>
  );
}
