import { redirect } from 'next/navigation';
import { getSession } from '@/lib/almas/session';
import { productsRepository } from '@/lib/products';
import { AdminShell } from '@/components/admin/AdminShell';
import { ProductsView } from '@/components/admin/ProductsView';

export const dynamic = 'force-dynamic';
export default async function ProductsPage() {
  if (!await getSession()) redirect('/admin/login');
  const products = await productsRepository().list();
  return <AdminShell title="Productos" subtitle="Cafés, kits y accesorios. Información, precios, existencias y empaque en una sola ficha.">
    <ProductsView products={products} />
  </AdminShell>;
}
