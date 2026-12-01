import React from 'react';
import type { Metadata } from 'next';
import { PrototypeNavStrip } from '@/components/shared/PrototypeNavStrip';
import { GratitudHeader } from '@/components/gratitud/GratitudHeader';
import { BrandFooter } from '@/components/shared/BrandFooter';

export const metadata: Metadata = {
  title: 'Gratitud Coffee · Café de especialidad en Modelia, Bogotá',
  description:
    'Café para encontrarnos. Cafés de especialidad, catas guiadas, espacio en Modelia y Meditation Kit.',
};

export default function GratitudLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0]">
      <PrototypeNavStrip activeContext="gratitud" />
      <GratitudHeader />
      {children}
      <BrandFooter brandName="Gratitud Coffee" brandId="gratitud" variant="light" />
    </div>
  );
}
