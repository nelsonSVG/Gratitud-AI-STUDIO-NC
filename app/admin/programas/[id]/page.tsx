import { notFound, redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { ProgramWorkspaceView } from '@/components/admin/ProgramWorkspaceView';
import { getSession } from '@/lib/almas/session';
import { programsRepository } from '@/lib/programs';
import { ProgramNotFoundError } from '@/lib/programs-validation';

export const dynamic = 'force-dynamic';

export default async function ProgramWorkspacePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin', 'docente'].includes(user.role)) redirect('/admin');
  const { id } = await params;
  let program;
  try {
    program = await programsRepository().get(id, { id: user.id, username: user.username, role: user.role });
  } catch (error) {
    if (error instanceof ProgramNotFoundError) notFound();
    throw error;
  }
  return <AdminShell title={program.title} subtitle="Contenido, inscritos, interesados, resultados y ajustes del programa.">
    <ProgramWorkspaceView program={program} canEdit={user.role === 'owner' || user.role === 'admin'} />
  </AdminShell>;
}
