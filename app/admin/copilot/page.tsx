import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminCopilotView } from '@/components/admin/AdminCopilotView';
import { getSession } from '@/lib/almas/session';
import { listAdminConversations } from '@/lib/admin-copilot';
import type { AdminConversation } from '@/lib/admin-copilot';

export const dynamic = 'force-dynamic';

export default async function CopilotPage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!['owner', 'admin'].includes(user.role)) redirect('/admin');
  let conversations: AdminConversation[] = [];
  try { conversations = await listAdminConversations(user.id); } catch { conversations = []; }
  return <AdminShell title="Copilot" subtitle="Gracia interna: consulta el panel, prepara contenido y te dice dónde hacer cada cambio.">
    <AdminCopilotView initialConversations={conversations} />
  </AdminShell>;
}
