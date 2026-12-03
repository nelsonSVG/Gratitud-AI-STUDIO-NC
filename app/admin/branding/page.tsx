import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { BrandingAdminView } from '@/components/admin/BrandingAdminView';

export const dynamic = 'force-dynamic';

export default function AdminBrandingPage() {
  return (
    <AdminShell
      title="Sistema visual y branding"
      subtitle="Normas de color, tipografía, favicon Phi e ilustraciones line-art para Gratitud Coffee y Almas en Gratitud."
    >
      <BrandingAdminView />
    </AdminShell>
  );
}
