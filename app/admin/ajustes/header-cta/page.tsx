import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { HeaderCtaAdminView } from '@/components/admin/HeaderCtaAdminView';
import { getHeaderCta } from '@/lib/site-settings';

export const dynamic = 'force-dynamic';

export default async function HeaderCtaPage() {
  const headerCta = await getHeaderCta();

  return (
    <AdminShell
      title="Botón del encabezado"
      subtitle="Elige qué oferta o producto se destaca en la navegación de Gratitud Coffee."
    >
      <HeaderCtaAdminView initial={headerCta} />
    </AdminShell>
  );
}
