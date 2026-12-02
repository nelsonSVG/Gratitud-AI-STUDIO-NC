import React from 'react';
import type { Metadata } from 'next';
import { MeditationKitPdpView } from '@/components/gratitud/MeditationKitPdpView';

export const metadata: Metadata = {
  title: 'Meditation Kit',
  description:
    'Un ritual cotidiano con café de especialidad, elementos de meditación y una guía de audio.',
  alternates: { canonical: '/productos/meditation-kit' },
};

export default function MeditationKitProductPage() {
  return <MeditationKitPdpView />;
}
