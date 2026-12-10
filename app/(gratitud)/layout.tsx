import React from 'react';
import type { Metadata } from 'next';
import { GratitudHeader } from '@/components/gratitud/GratitudHeader';
import { BrandFooter } from '@/components/shared/BrandFooter';
import { getHeaderCta } from '@/lib/site-settings';

/**
 * El botón del encabezado se lee por petición porque el equipo lo cambia desde
 * el panel. Forzar dinámico evita congelar la oferta destacada en el build.
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Gratitud Coffee | Specialty Coffee. Ancestral. Holistic.' },
  description:
    'Gratitud Coffee es café de especialidad ancestral y holístico en Modelia, Bogotá. Un espacio para el ritual de la taza, la calma y los saberes del origen.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Gratitud Coffee | Specialty Coffee. Ancestral. Holistic.',
    description:
      'Gratitud Coffee es café de especialidad ancestral y holístico en Modelia, Bogotá. Un espacio para el ritual de la taza, la calma y los saberes del origen.',
    url: 'https://www.gratitud.shop',
    siteName: 'Gratitud Coffee',
    locale: 'es_CO',
    type: 'website',
  },
};

export default async function GratitudLayout({ children }: { children: React.ReactNode }) {
  const headerCta = await getHeaderCta();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0]">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#FF6100] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <GratitudHeader headerCta={headerCta} />
      <div id="contenido" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </div>
      <BrandFooter brandName="Gratitud Coffee" brandId="gratitud" variant="light" />
    </div>
  );
}
