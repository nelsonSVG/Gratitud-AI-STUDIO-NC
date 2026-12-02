import React from 'react';
import type { Metadata } from 'next';
import { CoffeeCatalogView } from '@/components/gratitud/CoffeeCatalogView';

export const metadata: Metadata = {
  title: 'Cafés de especialidad',
  description:
    'Catálogo de cafés de especialidad de Gratitud Coffee. Consulta variedades, procesos y presentaciones.',
  alternates: { canonical: '/cafes' },
};

export default function GratitudCafesPage() {
  return <CoffeeCatalogView />;
}
