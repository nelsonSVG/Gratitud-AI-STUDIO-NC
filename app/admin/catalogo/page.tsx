import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { CatalogAdminView } from '@/components/admin/CatalogAdminView';

export default function AdminCatalogPage() {
  return (
    <AdminShell
      title="Catálogo unificado"
      subtitle="Gestión de las 18 referencias del catálogo, revisión de duplicidades y elementos de Almas en Gratitud."
    >
      <CatalogAdminView />
    </AdminShell>
  );
}
