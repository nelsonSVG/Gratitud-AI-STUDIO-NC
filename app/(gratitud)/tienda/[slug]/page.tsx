import Link from 'next/link';
import Image from 'next/image';
import { notFound, redirect } from 'next/navigation';
import { storefrontProducts } from '@/lib/storefront';
import { EditorialSection, EditorialHeadline, SectionKicker } from '@/components/shared/EditorialSystem';
import { ProductPurchase } from '@/components/shared/ProductPurchase';
import { ProductAvailabilityBadge } from '@/components/shared/ProductAvailabilityBadge';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = (await storefrontProducts()).find(item => item.slug === slug);
  return { title: product ? `${product.name} | Gratitud Coffee` : 'Producto no encontrado', alternates: { canonical: `/tienda/${slug}` } };
}
export default async function ProductStorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = (await storefrontProducts()).find(item => item.slug === slug);
  if (!product) notFound();
  if (product.type === 'coffee') redirect(`/cafes/${product.slug}`);
  if (product.slug === 'meditation-kit') redirect('/meditation-kit');
  if (product.slug === 'kit-navidad') redirect('/regalos/kit-navidad');
  return <main className="flex-1">
    <EditorialSection tone="paper" containerClassName="py-12 lg:py-16">
      <Link href="/tienda" className="mb-8 inline-block text-sm text-[var(--brand-petrol)] transition hover:underline">Volver a la tienda</Link>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          {product.media.map(asset => <div key={asset.url} className="relative mb-4 aspect-square rounded-xl bg-white"><Image src={asset.url} alt={asset.alt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-contain p-4" /></div>)}
          {!product.media.length && <p className="editorial-italic text-3xl text-[var(--brand-orange)]">Gratitud Coffee</p>}
        </div>
        <div className="space-y-6">
          <SectionKicker>Gratitud Coffee</SectionKicker>
          <EditorialHeadline before={product.name} as="h1" size="section" />
          <p className="editorial-body whitespace-pre-line">{product.description}</p>
          {product.availability !== 'available' ? (
            <div className="rounded-xl bg-[var(--color-canvas)] p-5">
              <ProductAvailabilityBadge availability={product.availability} />
              <p className="mt-3 text-sm text-[var(--brand-gray)]">
                {product.availability === 'sold_out'
                  ? 'Se agotó por ahora. Escríbenos y te avisamos cuando vuelva a estar disponible.'
                  : 'Todavía no está a la venta. Escríbenos si quieres que te avisemos cuando abramos pedidos.'}
              </p>
            </div>
          ) : <ProductPurchase name={product.name} variants={product.variants} />}
        </div>
      </div>
    </EditorialSection>
  </main>;
}
