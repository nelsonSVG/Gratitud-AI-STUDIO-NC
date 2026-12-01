import React from 'react';
import type { Metadata } from 'next';
import { PrototypeNavStrip } from '@/components/shared/PrototypeNavStrip';
import { BrandFooter } from '@/components/shared/BrandFooter';

export const metadata: Metadata = {
  title: 'Panel Local · Gratitud Coffee & Almas en Gratitud',
  description:
    'Demostración local unificada de catálogo, inventario, editor de etiquetas SVG y mockups.',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6]">
      <PrototypeNavStrip activeContext="admin" />
      {children}
      <BrandFooter brandName="Gratitud Coffee & Almas en Gratitud" variant="admin" />
    </div>
  );
}
