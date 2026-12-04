import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { getSession } from '@/lib/almas/session';

export const dynamic = 'force-dynamic';

export default async function AlmasAdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect('/admin/login');

  return (
    <AdminShell title="Administración" subtitle="Gratitud Coffee · Almas en Gratitud">
      {children}
    </AdminShell>
  );
}
