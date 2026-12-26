import React from 'react';
import type { Metadata } from 'next';
import { KitNavidadView } from '@/components/gratitud/KitNavidadView';
import { KIT_NAVIDAD, formatCop } from '@/lib/data/kit-navidad';

const price = formatCop(KIT_NAVIDAD.priceCents);

export const metadata: Metadata = {
  title: `${KIT_NAVIDAD.name} · ${KIT_NAVIDAD.edition}`,
  description:
    'Máquina de espresso portátil y una bolsa de 250 g del blend Ancestros. Café de especialidad para el trabajo, el viaje o para regalar.',
  alternates: { canonical: KIT_NAVIDAD.route },
  openGraph: {
    title: `${KIT_NAVIDAD.name} · ${KIT_NAVIDAD.edition}`,
    description: `El kit completo incluye ${KIT_NAVIDAD.includes[0].title} y ${KIT_NAVIDAD.includes[1].title}. ${price}.`,
    url: `https://www.gratitud.shop${KIT_NAVIDAD.route}`,
    siteName: 'Gratitud Coffee',
    locale: 'es_CO',
    type: 'website',
    images: [
      {
        url: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp',
        width: 1700,
        height: 1350,
        alt: 'Máquina de espresso portátil y bolsa de café Ancestros de 250 gramos',
      },
    ],
  },
};

export default function KitNavidadPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${KIT_NAVIDAD.name} · ${KIT_NAVIDAD.edition}`,
    description:
      'Máquina de espresso portátil y una bolsa de 250 g del blend Ancestros de Gratitud Coffee.',
    brand: { '@type': 'Brand', name: 'Gratitud Coffee' },
    image: [
      'https://www.gratitud.shophttps://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp',
    ],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'COP',
      price: Math.round(KIT_NAVIDAD.priceCents / 100),
      availability: 'https://schema.org/InStock',
      url: `https://www.gratitud.shop${KIT_NAVIDAD.route}`,
      seller: { '@type': 'Organization', name: 'Gratitud Coffee' },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Datos estructurados del producto. Sin reseñas inventadas.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <KitNavidadView />
    </>
  );
}
