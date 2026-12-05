import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { AppointmentsAdminView } from '@/components/admin/AppointmentsAdminView';
import { getSession } from '@/lib/almas/session';

export const dynamic = 'force-dynamic';

export default async function SessionsPage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin', 'docente'].includes(user.role)) redirect('/admin');
  return <AdminShell title="Sesiones" subtitle="Servicios de Almas, duración, precio y publicación.">
    <AppointmentsAdminView initialTab="servicios" canEdit={user.role === 'owner' || user.role === 'admin'} />
  </AdminShell>;
}
