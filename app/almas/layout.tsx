import React from 'react';
import type { Metadata } from 'next';
import { AlmasHeader } from '@/components/almas/AlmasHeader';
import { BrandFooter } from '@/components/shared/BrandFooter';

export const metadata: Metadata = {
  title: { absolute: 'Almas en Gratitud · Felipe Trujillo' },
  description:
    'Espacio de reflexión, acompañamiento espiritual, tarot evolutivo, constelaciones y formación Magia I.',
  robots: { index: false, follow: false },
};

export default function AlmasLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-brand="almas" className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <AlmasHeader />
      {children}
      <BrandFooter brandName="Almas en Gratitud" brandId="almas" variant="light" />
    </div>
  );
}
