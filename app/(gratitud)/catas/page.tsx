import React from 'react';
import type { Metadata } from 'next';
import { TastingsView } from '@/components/gratitud/TastingsView';

export const metadata: Metadata = {
  title: 'Catas y regalos',
  description:
    'Catas de café para compartir, regalar o vivir en equipo. Solicita tu experiencia en Gratitud Coffee.',
  alternates: { canonical: '/catas' },
};

export default function GratitudCatasPage() {
  return <TastingsView />;
}
