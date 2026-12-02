import React from 'react';
import type { Metadata } from 'next';
import { SpaceView } from '@/components/gratitud/SpaceView';

export const metadata: Metadata = {
  title: 'El espacio',
  description:
    'Un espacio en Modelia, Bogotá, para conversar, compartir saberes y encontrarse alrededor del café.',
  alternates: { canonical: '/espacio' },
};

export default function GratitudEspacioPage() {
  return <SpaceView />;
}
