import React from 'react';
import type { Metadata } from 'next';
import { MeditationKitPdpView } from '@/components/gratitud/MeditationKitPdpView';
import { getMeditationKit } from '@/lib/meditation-kit';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Meditation Kit',
  description:
    'Café de especialidad y siete elementos para acompañar tu práctica de meditación.',
  alternates: { canonical: '/productos/meditation-kit' },
};

export default async function MeditationKitProductPage() {
  const kit = await getMeditationKit();
  if (!kit) notFound();
  return <MeditationKitPdpView kit={kit} />;
}
