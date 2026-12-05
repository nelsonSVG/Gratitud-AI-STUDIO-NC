import Link from 'next/link';
import Image from 'next/image';
import { storefrontProducts } from '@/lib/storefront';
import { EditorialSection, EditorialHeadline, SectionKicker } from '@/components/shared/EditorialSystem';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tienda | Gratitud Coffee',
  alternates: { canonical: '/tienda' },
};

export default async function StorePage() {
  const products = await storefrontProducts();
  return <main className="flex-1">
    <EditorialSection tone="paper" containerClassName="py-12 lg:py-16">
      <SectionKicker>Gratitud Coffee</SectionKicker>
      <EditorialHeadline before="Cafés y" accent="otros productos" as="h1" size="hero" />
      <p className="editorial-lead mt-5 max-w-xl text-lg">Nuestros cafés de especialidad y competencia, junto a los productos de Gratitud Coffee. Prepara tu pedido y confírmalo con Felipe por WhatsApp.</p>
      <Link href="/meditation-kit" className="mt-5 inline-block py-2 text-sm font-semibold text-[var(--brand-petrol)] transition hover:underline">Conocer el Meditation Kit</Link>
    </EditorialSection>
    <EditorialSection tone="white" containerClassName="py-10 lg:py-16">
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(product => <li key={product.id}>
          <Link href={`/tienda/${product.slug}`} className="group block">
            {product.media[0] ? <div className="relative mb-4 aspect-square rounded-xl bg-[var(--color-canvas)]">
              <Image src={product.media[0].url} alt={product.media[0].alt} fill sizes="(max-width:640px) 100vw, 33vw" className="object-contain p-4 transition-transform group-hover:scale-[1.02] motion-reduce:transform-none" />
            </div> : <div className="mb-4 flex aspect-[4/3] items-end rounded-xl bg-[var(--color-canvas)] p-6"><p className="editorial-subheading text-2xl text-[var(--brand-gray)]">{product.name}</p></div>}
            <h2 className="editorial-subheading text-xl transition-colors group-hover:text-[var(--brand-orange)]">{product.name}</h2>
            <p className="mt-2 text-sm">{product.variants[0]?.price_cents == null ? 'Precio por consulta' : new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.variants[0].price_cents / 100)}</p>
          </Link>
        </li>)}
      </ul>
      {!products.length && <p>Estamos preparando los productos de la tienda. Puedes consultar con Felipe por WhatsApp.</p>}
    </EditorialSection>
  </main>;
}
