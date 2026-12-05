import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/almas/session';
import { productsRepository, productToCoffee, ProductNotFoundError } from '@/lib/products';
import { PRODUCT_ID } from '@/lib/product-validation';
import { AdminShell } from '@/components/admin/AdminShell';
import { ProductEditorView } from '@/components/admin/ProductEditorView';

export const dynamic = 'force-dynamic';
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  if (!await getSession()) redirect('/admin/login');
  const { id } = await params;
  if (!PRODUCT_ID.test(id)) notFound();
  const product = await productsRepository().get(id).catch(error => {
    if (error instanceof ProductNotFoundError) notFound();
    throw error;
  });
  return <AdminShell title={product.name} subtitle="Todo lo que necesitas para administrar este producto.">
    <ProductEditorView key={product.id} product={product} coffee={product.type === 'coffee' ? productToCoffee(product) : undefined} />
  </AdminShell>;
}
