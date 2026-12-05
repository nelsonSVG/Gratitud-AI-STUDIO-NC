import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/almas/session';
import { eventsRepository } from '@/lib/events';
import { AdminShell } from '@/components/admin/AdminShell';
import { EventsAdminView } from '@/components/admin/EventsAdminView';

export const dynamic = 'force-dynamic';
export default async function EventsPage() {
  const session = await getSession();
  if (!session) redirect('/admin/login');
  if (!['owner', 'admin', 'editor', 'docente', 'viewer'].includes(session.role)) notFound();
  const events = await eventsRepository().list();
  return <AdminShell title="Eventos" subtitle="Organización, afiches y publicación en Gratitud Coffee y Almas en Gratitud.">
    <EventsAdminView events={events} canEdit={session.role === 'owner' || session.role === 'admin'} />
  </AdminShell>;
}
