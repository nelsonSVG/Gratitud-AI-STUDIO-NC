import { redirect } from 'next/navigation';
import { getSession } from '@/lib/almas/session';
import { canEditSettings } from '@/lib/almas/user-auth';
import { AdminShell } from '@/components/admin/AdminShell';
import { ProductEditorView } from '@/components/admin/ProductEditorView';

export default async function NewProductPage() {
  const user = await getSession();
  if (!user) redirect('/admin/login');
  if (!canEditSettings(user.role)) redirect('/admin/productos');
  return <AdminShell title="Nuevo producto" subtitle="Empieza con un borrador. Después puedes preparar la etiqueta y publicarlo.">
    <ProductEditorView />
  </AdminShell>;
}
