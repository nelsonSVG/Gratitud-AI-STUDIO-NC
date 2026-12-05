import React from 'react';
import type { Metadata } from 'next';
import { MeditationKitLandingView } from '@/components/gratitud/MeditationKitLandingView';
import { getMeditationKit } from '@/lib/meditation-kit';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Meditation Kit',
  description:
    'Café de especialidad y siete elementos para acompañar tu práctica de meditación.',
  alternates: { canonical: '/meditation-kit' },
};

export default async function MeditationKitLandingPage() {
  const kit = await getMeditationKit();
  if (!kit) notFound();
  return <MeditationKitLandingView kit={kit} />;
}
