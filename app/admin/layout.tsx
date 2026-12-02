import React from 'react';
import type { Metadata } from 'next';
import { BrandFooter } from '@/components/shared/BrandFooter';

export const metadata: Metadata = {
  title: { absolute: 'Administración · Gratitud' },
  description: 'Administración de catálogo, inventario, etiquetas y mockups.',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6]">
      {children}
      <BrandFooter brandName="Gratitud" variant="admin" />
    </div>
  );
}
