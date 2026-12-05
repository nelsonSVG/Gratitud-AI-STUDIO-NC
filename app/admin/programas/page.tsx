import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { ProgramsAdminView } from '@/components/admin/ProgramsAdminView';
import { getSession } from '@/lib/almas/session';
import { programsRepository } from '@/lib/programs';

export const dynamic = 'force-dynamic';

export default async function ProgramsPage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin', 'docente'].includes(user.role)) redirect('/admin');
  const programs = await programsRepository().list({ id: user.id, username: user.username, role: user.role });
  return <AdminShell title="Programas" subtitle="Cursos y entrenamientos de Almas en Gratitud.">
    <ProgramsAdminView programs={programs} canEdit={user.role === 'owner' || user.role === 'admin'} />
  </AdminShell>;
}
