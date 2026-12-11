import { redirect } from 'next/navigation';
import { getSession } from '@/lib/almas/session';
import { listVersions } from '@/lib/funnel/store';
import { AdminShell } from '@/components/admin/AdminShell';
import { FunnelAdminView } from '@/components/admin/FunnelAdminView';

export const dynamic = 'force-dynamic';

export default async function FunnelsPage() {
  const session = await getSession();
  if (!session) redirect('/admin/login');
  if (!['owner', 'admin'].includes(session.role)) redirect('/admin');

  let versions: Awaited<ReturnType<typeof listVersions>> = [];
  let error = '';
  try {
    versions = await listVersions('kit-navidad');
  } catch {
    error = 'No se pudieron leer las versiones del funnel.';
  }

  return (
    <AdminShell
      title="Funnels"
      subtitle="Versiones del flujo de venta. Lo publicado es lo que ve el cliente."
    >
      {error
        ? <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800">{error}</p>
        : <FunnelAdminView versions={versions} />}
    </AdminShell>
  );
}
