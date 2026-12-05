import React from 'react';
import { listPublishedCoffees } from '@/lib/products';
import { notFound } from 'next/navigation';
import { CoffeePdpView } from '@/components/gratitud/CoffeePdpView';

export const dynamic = 'force-dynamic';

export default async function CoffeeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(await listPublishedCoffees()).some(coffee => coffee.id === slug)) notFound();
  return <CoffeePdpView slug={slug} />;
}
