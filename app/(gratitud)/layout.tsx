import React from 'react';
import type { Metadata } from 'next';
import { GratitudHeader } from '@/components/gratitud/GratitudHeader';
import { BrandFooter } from '@/components/shared/BrandFooter';

export const metadata: Metadata = {
  title: { absolute: 'Gratitud Coffee · Café de especialidad en Modelia, Bogotá' },
  description:
    'Café para encontrarnos. Cafés de especialidad, catas guiadas, espacio en Modelia y Meditation Kit.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Gratitud Coffee · Café de especialidad en Modelia, Bogotá',
    description:
      'Cafés de especialidad, catas guiadas, espacio en Modelia y Meditation Kit.',
    url: 'https://www.gratitud.shop',
    siteName: 'Gratitud Coffee',
    locale: 'es_CO',
    type: 'website',
  },
};

export default function GratitudLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0]">
      <GratitudHeader />
      {children}
      <BrandFooter brandName="Gratitud Coffee" brandId="gratitud" variant="light" />
    </div>
  );
}
