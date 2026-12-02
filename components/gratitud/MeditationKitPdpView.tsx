import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Info, MessageCircle } from 'lucide-react';
import { MEDITATION_KIT } from '@/lib/data/shared';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeRitualSunMotif } from '@/components/almas/SacredGeometry';
import { HolisticPlate, MeditationKitAltarArt } from '@/components/shared/HolisticLineArt';

export function MeditationKitPdpView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F6F5F0] text-[#222220]">
        <section className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
          <nav
            aria-label="Ruta de navegación"
            className="oryzo-label text-[11px] text-[#5A5A56] mb-8 flex flex-wrap items-center gap-2"
          >
            <Link href={ROUTES.gratitud.home} className="hover:text-[#222220] hover:underline">
              Gratitud Coffee
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={ROUTES.gratitud.cafes} className="hover:text-[#222220] hover:underline">
              Productos
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#222220]">{MEDITATION_KIT.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-[18px] items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-white">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.gratitudMeditationKit}
                    alt="Meditation Kit de Gratitud Coffee con café 250g, salvia blanca, palo santo, cuenco artesanal, vial de granos e incienso"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 pt-1">
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="oryzo-label inline-flex items-center gap-2 text-xs text-[#C24600] border-b border-[#FF6100]/60 pb-1 hover:text-[#222220] hover:border-[#222220] transition-colors"
                >
                  Ver página editorial dedicada del Meditation Kit
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <CoffeeRitualSunMotif className="w-6 h-6 text-[#FF6100]" />
              </div>
            </div>

            <div className="lg:col-span-6 rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-3">
                  <p className="oryzo-label text-xs text-[#C24600]">
                    Producto comercial · Gratitud Coffee
                  </p>
                  <h1 className="oryzo-display text-3xl sm:text-4xl text-[#222220]">
                    {MEDITATION_KIT.name}
                  </h1>
                  <p className="oryzo-body-lead text-base sm:text-lg text-[#5A5A56]">
                    {MEDITATION_KIT.subtitle}
                  </p>
                </div>
                <HolisticPlate className="p-3 shrink-0 self-start">
                  <MeditationKitAltarArt className="w-20 h-16" />
                </HolisticPlate>
              </div>

              <div className="p-4 rounded-[12px] bg-[#FAF7F2] border border-dashed border-[#C24600]/40 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div className="space-y-1">
                  <p className="oryzo-label text-xs text-[#222220]">
                    {MEDITATION_KIT.commercialStatus}
                  </p>
                  <p className="oryzo-legal text-[10px] text-[#5A5A56]">
                    {MEDITATION_KIT.priceStatus} · {MEDITATION_KIT.availabilityStatus} ·{' '}
                    {MEDITATION_KIT.shippingStatus}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-dashed border-[#D6D1C7]">
                <h2 className="oryzo-label text-xs text-[#222220]">
                  Contenido documentado del kit
                </h2>
                <ul className="space-y-2.5">
                  {MEDITATION_KIT.contents.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 oryzo-body text-sm text-[#5A5A56]">
                      <Check
                        className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-dashed border-[#D6D1C7] flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-pill-cta flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  {MEDITATION_KIT.ctaLabel}
                </a>
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="oryzo-ghost-btn inline-flex items-center justify-center px-5 py-3 text-xs whitespace-nowrap text-center"
                >
                  Ver narrativa y forma de uso
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
