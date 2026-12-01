import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { InventoryAdminView } from '@/components/admin/InventoryAdminView';

export default function AdminInventoryPage() {
  return (
    <AdminShell
      title="Inventario local (borrador)"
      subtitle="Control demostrativo de existencias y disponibilidad. Las referencias sin registro muestran Pendiente de registrar."
    >
      <InventoryAdminView />
    </AdminShell>
  );
}
