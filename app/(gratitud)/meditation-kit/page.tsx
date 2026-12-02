import React from 'react';
import type { Metadata } from 'next';
import { MeditationKitLandingView } from '@/components/gratitud/MeditationKitLandingView';

export const metadata: Metadata = {
  title: 'Meditation Kit',
  description:
    'Un ritual cotidiano con café de especialidad, elementos de meditación y una guía de audio.',
  alternates: { canonical: '/meditation-kit' },
};

export default function MeditationKitLandingPage() {
  return <MeditationKitLandingView />;
}
