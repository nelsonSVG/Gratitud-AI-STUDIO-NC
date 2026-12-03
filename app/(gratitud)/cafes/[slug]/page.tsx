import React from 'react';
import { INITIAL_COFFEES } from '@/lib/data/coffees';
import { CoffeePdpView } from '@/components/gratitud/CoffeePdpView';

export function generateStaticParams() {
  return INITIAL_COFFEES.map((c) => ({ slug: c.id }));
}

export default async function CoffeeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CoffeePdpView slug={slug} />;
}
