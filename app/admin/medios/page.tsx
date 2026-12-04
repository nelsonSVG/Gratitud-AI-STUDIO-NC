import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { MediaLibraryView } from '@/components/admin/MediaLibraryView';

export const dynamic = 'force-dynamic';

export default function AdminMediaPage() {
  return (
    <AdminShell
      title="Biblioteca de medios"
      subtitle="Sube flyers, fotos y portadas una sola vez para usarlos en cafés, eventos y programas."
    >
      <MediaLibraryView />
    </AdminShell>
  );
}
