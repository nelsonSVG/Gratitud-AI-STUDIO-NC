import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { MockupsStudioView } from '@/components/admin/MockupsStudioView';

export default function AdminMockupsPage() {
  return (
    <AdminShell
      title="Mockups de empaque"
      subtitle="Previsualización de estudio para empaques azul petróleo, transparente y edición Navidad con etiqueta SVG en capa independiente."
    >
      <MockupsStudioView />
    </AdminShell>
  );
}
