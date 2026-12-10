import Link from 'next/link';
import Image from 'next/image';
import { storefrontProducts } from '@/lib/storefront';
import { productToCoffee } from '@/lib/products';
import { listPublicProductLabels } from '@/lib/public-product-labels';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { EditorialSection, EditorialHeadline, SectionKicker } from '@/components/shared/EditorialSystem';
import { KIT_NAVIDAD } from '@/lib/data/kit-navidad';
import { ProductAvailabilityBadge } from '@/components/shared/ProductAvailabilityBadge';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tienda | Gratitud Coffee',
  alternates: { canonical: '/tienda' },
};

const cop = (cents: number | null) => cents == null
  ? 'Precio por consulta'
  : new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(cents / 100);

export default async function StorePage() {
  const products = await storefrontProducts();
  const coffees = products.filter(product => product.type === 'coffee').map(productToCoffee);
  const labels = await listPublicProductLabels(coffees);
  const coffeeBySlug = new Map(coffees.map(coffee => [coffee.id, coffee]));

  return <main className="flex-1">
    <EditorialSection tone="paper" containerClassName="py-12 lg:py-16">
      <SectionKicker>Gratitud Coffee</SectionKicker>
      <EditorialHeadline before="Cafés y" accent="otros productos" as="h1" size="hero" />
      <p className="editorial-lead mt-5 max-w-xl text-lg">Nuestros cafés de especialidad y competencia, junto a los productos de Gratitud Coffee. Prepara tu pedido y confírmalo con Felipe por WhatsApp.</p>
      <Link href="/meditation-kit" className="mt-5 inline-block py-2 text-sm font-semibold text-[var(--brand-petrol)] transition hover:underline">Conocer el Meditation Kit</Link>
    </EditorialSection>
    <EditorialSection tone="white" containerClassName="py-10 lg:py-16">
      <ul data-reveal-group className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(product => {
          const coffee = product.type === 'coffee' ? coffeeBySlug.get(product.slug) : undefined;
          const href = coffee
            ? `/cafes/${product.slug}`
            : product.slug === 'kit-navidad'
              ? '/regalos/kit-navidad'
              : `/tienda/${product.slug}`;
          const media = product.media[0];
          return <li key={product.id}>
            <Link href={href} className="group block">
              {coffee ? <div className="mb-4 flex aspect-square items-center justify-center rounded-xl bg-[var(--color-canvas)] p-4 transition-transform group-hover:-translate-y-1 motion-reduce:transform-none">
                <StudioBagMockup
                  labelConfig={labels[coffee.id] ?? labelConfigFromCoffee(coffee, 'es')}
                  finish={coffee.recommendedBag}
                  size="md"
                  className="w-full"
                />
              </div> : media ? <div className="relative mb-4 aspect-square rounded-xl bg-[var(--color-canvas)]">
                <Image src={media.url} alt={media.alt} fill sizes="(max-width:640px) 100vw, 33vw" className="object-contain p-4 transition-transform group-hover:scale-[1.02] motion-reduce:transform-none" />
              </div> : <div className="mb-4 flex aspect-[4/3] items-end rounded-xl bg-[var(--color-canvas)] p-6"><p className="editorial-subheading text-2xl text-[var(--brand-gray)]">{product.name}</p></div>}
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--brand-orange)]">{coffee ? 'Café de especialidad' : product.slug === 'kit-navidad' ? 'Edición Navidad' : product.type === 'kit' ? 'Kit ritual' : 'Producto'}</p>
              <h2 className="editorial-subheading mt-1 text-xl transition-colors group-hover:text-[var(--brand-orange)]">{product.name}</h2>
              <p className="mt-2 text-xl font-extrabold tracking-[-0.03em] tabular-nums text-[var(--brand-gray)]">
                {product.availability !== 'available'
                  ? <ProductAvailabilityBadge availability={product.availability} />
                  : cop(product.slug === 'kit-navidad' ? KIT_NAVIDAD.priceCents : product.variants[0]?.price_cents ?? null)}
              </p>
              {coffee && <p className="mt-1 text-xs text-[var(--color-ink-muted)]">{coffee.variety} · {coffee.process.split('·')[0].trim()}</p>}
            </Link>
          </li>;
        })}
      </ul>
      {!products.length && <p>Estamos preparando los productos de la tienda. Puedes consultar con Felipe por WhatsApp.</p>}
    </EditorialSection>
  </main>;
}
