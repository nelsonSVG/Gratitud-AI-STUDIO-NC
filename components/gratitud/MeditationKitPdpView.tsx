'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Info, MessageCircle, ShoppingBag } from 'lucide-react';
import { MEDITATION_KIT } from '@/lib/data/shared';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { useCatalogStore } from '@/lib/catalog-store';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  EditorialBreadcrumbs,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function MeditationKitPdpView() {
  const { addToOrderBag, setIsBagOpen } = useCatalogStore();
  const [added, setAdded] = useState(false);

  const handleAddKit = () => {
    addToOrderBag({
      productType: 'meditation-kit',
      productId: MEDITATION_KIT.id,
      title: MEDITATION_KIT.name,
      subtitle: 'Edición ritual de 7 elementos',
      presentation: 'Caja ritual',
      quantity: 1,
    });
    setAdded(true);
    setIsBagOpen(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        <EditorialSection tone="paper" borderBottom={false} containerClassName="py-10 lg:py-16">
          <div className="mb-8">
            <EditorialBreadcrumbs
              items={[
                { label: 'Gratitud Coffee', href: ROUTES.gratitud.home },
                { label: 'Productos', href: ROUTES.gratitud.cafes },
                { label: MEDITATION_KIT.name },
              ]}
            />
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden border border-[#DDD8CE] bg-[#EFECE3]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.editorial.photoMeditationKit}
                    alt="Meditation Kit de Gratitud Coffee con café 250g, salvia blanca, palo santo, cuenco artesanal y libreta"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#C24600] hover:border-[#C24600] transition-colors"
                >
                  Ver guía editorial y forma de uso
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </Link>

                <div className="relative w-32 h-32 shrink-0">
                  <Image
                    src={ASSETS.editorial.lineartMeditationLarge}
                    alt="Ilustración line art de meditación y sol para el Meditation Kit"
                    fill
                    loading="eager"
                    sizes="128px"
                    className="object-contain engraving-knockout"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-[16px] border border-[#DDD8CE] bg-white p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <SectionKicker>Producto comercial · Gratitud Coffee</SectionKicker>
                <EditorialHeadline
                  as="h1"
                  size="section"
                  before={MEDITATION_KIT.name}
                  accent="de 7 elementos"
                  accentStyle="italic"
                  accentColorClass="text-[#C24600]"
                />
                <p className="editorial-lead text-base sm:text-lg text-[#56554E]">
                  {MEDITATION_KIT.subtitle}
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-[#FAF7F2] border border-[#DDD8CE] flex items-start gap-3">
                <Info className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#20201D]">
                    {MEDITATION_KIT.commercialStatus}
                  </p>
                  <p className="text-xs text-[#56554E]">
                    {MEDITATION_KIT.priceStatus} · {MEDITATION_KIT.availabilityStatus} ·{' '}
                    {MEDITATION_KIT.shippingStatus}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#DDD8CE]">
                <h2 className="editorial-meta text-xs uppercase text-[#20201D]">
                  Contenido documentado del kit
                </h2>
                <ul className="space-y-2.5">
                  {MEDITATION_KIT.contents.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 editorial-body text-sm text-[#56554E]">
                      <Check
                        className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#DDD8CE] flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-pill-cta flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  {MEDITATION_KIT.ctaLabel}
                </a>
                <button
                  type="button"
                  onClick={handleAddKit}
                  className="oryzo-ghost-btn inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 text-[#0D3A52]" strokeWidth={2} aria-hidden="true" />
                      En tu pedido
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                      Agregar al pedido
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
