import React from 'react';
import type { Metadata } from 'next';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';

export const metadata: Metadata = {
  title: 'Acceso administrativo',
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const requested = typeof params.next === 'string' ? params.next : '';
  const nextPath =
    requested.startsWith('/admin') && !requested.startsWith('/admin/login')
      ? requested
      : '/admin/catalogo';

  return <AdminLoginForm nextPath={nextPath} />;
}
