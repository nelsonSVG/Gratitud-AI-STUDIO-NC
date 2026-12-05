import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { AssistantsAdminView } from '@/components/admin/AssistantsAdminView';
import { getSession } from '@/lib/almas/session';
import { assistantStatus } from '@/lib/assistant-repository';

export const dynamic = 'force-dynamic';

export default async function AssistantsPage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin'].includes(user.role)) redirect('/admin');
  const status = await assistantStatus();
  return <AdminShell title="Asistentes" subtitle="Gracia y Alma: proveedores, modelos, llaves y activación.">
    <AssistantsAdminView initialStatus={status} canManageKeys={user.role === 'owner'} />
  </AdminShell>;
}
