import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { LabelEditorView } from '@/components/admin/LabelEditorView';

export default function AdminLabelsPage() {
  return (
    <AdminShell
      title="Editor de etiquetas SVG"
      subtitle="Diseña y exporta etiquetas vectoriales limpias (SVG, PNG o impresión/PDF) con dimensiones configurables y validación de desbordamiento."
    >
      <LabelEditorView />
    </AdminShell>
  );
}
