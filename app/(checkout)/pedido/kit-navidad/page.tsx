import type { Metadata } from 'next';
import { listPublishedProducts, productToCoffee } from '@/lib/products';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { isProductListed, isProductPurchasable } from '@/lib/catalog-availability';
import { KIT_NAVIDAD } from '@/lib/data/kit-navidad';
import { KitFunnelCheckout, type FunnelCoffee } from '@/components/gratitud/KitFunnelCheckout';
import { FUNNEL_DEFAULT_CONFIG, getActiveConfig } from '@/lib/funnel/store';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Pedir el Kit Navidad | Gratitud Coffee',
  description: 'Arma tu pedido del Kit Navidad: molienda, café, bolsas adicionales y entrega.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/regalos/kit-navidad' },
};

export default async function KitOrderPage() {
  const products = await listPublishedProducts();
  const config = (await getActiveConfig('kit-navidad')) ?? FUNNEL_DEFAULT_CONFIG;

  const coffees: FunnelCoffee[] = products
    .filter(product => product.type === 'coffee' && isProductListed(product))
    .flatMap(product => {
      const variant = product.variants.find(item => item.status === 'published' && item.price_cents !== null);
      if (!variant || variant.price_cents === null) return [];
      const legacy = productToCoffee(product);
      return [{
        slug: product.slug,
        name: product.name,
        presentation: variant.name,
        priceCents: variant.price_cents,
        purchasable: isProductPurchasable(product),
        finish: legacy.recommendedBag,
        label: labelConfigFromCoffee(legacy, 'es'),
        notes: typeof product.coffee_metadata.tasting_notes === 'string'
          ? product.coffee_metadata.tasting_notes
          : '',
      }];
    })
    .sort((a, b) => a.priceCents - b.priceCents);

  return (
    <main className="flex-1">
      <KitFunnelCheckout
        coffees={coffees}
        kitPriceCents={KIT_NAVIDAD.priceCents}
        includedSlug="ancestros-blend"
        config={config}
      />
    </main>
  );
}
