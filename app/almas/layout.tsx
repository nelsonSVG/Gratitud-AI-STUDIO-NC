import React from 'react';
import type { Metadata } from 'next';
import { AlmasHeader } from '@/components/almas/AlmasHeader';
import { PodcastPlayerProvider } from '@/components/almas/PodcastPlayer';
import { BrandFooter } from '@/components/shared/BrandFooter';
import { headers } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const path = requestHeaders.get('x-gratitud-path') ?? '/';
  return {
  metadataBase: new URL('https://www.almasengratitud.com'),
  title: { absolute: 'Almas en Gratitud' },
  description:
    'Un espacio para sanarte y expandir tu conciencia. Acompañamiento espiritual, podcast Interiormente y formación Magia I con Felipe Trujillo.',
  alternates: { canonical: `https://www.almasengratitud.com${path.startsWith('/almas') ? path.slice(6) || '/' : path}` },
  openGraph: {
    title: 'Almas en Gratitud',
    description: 'Un espacio para sanarte y expandir tu conciencia.',
    siteName: 'Almas en Gratitud',
    url: 'https://www.almasengratitud.com',
  },
  twitter: { card: 'summary_large_image', title: 'Almas en Gratitud' },
  verification: { other: { 'facebook-domain-verification': 'ql5fpwq174svrmyi7s1odqcq54vv28' } },
  robots: { index: process.env.ALMAS_SITE_ENABLED === 'true', follow: process.env.ALMAS_SITE_ENABLED === 'true' },
};
}

export default function AlmasLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-brand="almas" className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <AlmasHeader />
      <PodcastPlayerProvider>{children}</PodcastPlayerProvider>
      <BrandFooter brandName="Almas en Gratitud" brandId="almas" variant="light" />
    </div>
  );
}
