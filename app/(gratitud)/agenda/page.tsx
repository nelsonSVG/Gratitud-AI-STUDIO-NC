import React from 'react';
import type { Metadata } from 'next';
import { AgendaGratitudView } from '@/components/gratitud/AgendaGratitudView';

export const metadata: Metadata = {
  title: 'Agenda y eventos',
  description:
    'Próximas catas, encuentros y experiencias en Gratitud Coffee.',
  alternates: { canonical: '/agenda' },
};

export default async function GratitudAgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ evento?: string }>;
}) {
  const { evento } = await searchParams;
  return <AgendaGratitudView initialEventId={evento} />;
}
