import React from 'react';
import type { Metadata } from 'next';
import { PrototypeNavStrip } from '@/components/shared/PrototypeNavStrip';
import { AlmasHeader } from '@/components/almas/AlmasHeader';
import { BrandFooter } from '@/components/shared/BrandFooter';

export const metadata: Metadata = {
  title: 'Almas en Gratitud · Felipe Trujillo',
  description:
    'Espacio de reflexión, acompañamiento espiritual, tarot evolutivo, constelaciones y formación Magia I.',
};

export default function AlmasLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <PrototypeNavStrip activeContext="almas" />
      <AlmasHeader />
      {children}
      <BrandFooter brandName="Almas en Gratitud" brandId="almas" variant="light" />
    </div>
  );
}
