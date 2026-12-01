import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Info, MessageCircle } from 'lucide-react';
import { MEDITATION_KIT } from '@/lib/data/shared';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { CoffeeRitualSunMotif } from '@/components/almas/SacredGeometry';

export function MeditationKitPdpView() {
  return (
    <main className="flex-1 bg-[#F6F5F0] text-[#2C2C2A]">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Ruta de navegación" className="text-xs text-[#5A5A56] mb-6 flex items-center gap-2">
            <Link href={ROUTES.gratitud.home} className="hover:underline">
              Gratitud Coffee
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={ROUTES.gratitud.cafes} className="hover:underline">
              Productos
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#222220] font-semibold">{MEDITATION_KIT.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Galería izquierda */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#444444]/12 bg-[#ECEAE2]">
                <Image
                  src={ASSETS.generated.gratitudMeditationKit}
                  alt="Meditation Kit de Gratitud Coffee con café 250g, salvia blanca, palo santo, cuenco artesanal, vial de granos e incienso"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#C24600] hover:underline"
                >
                  Ver página editorial dedicada del Meditation Kit
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <CoffeeRitualSunMotif className="w-5 h-5 text-[#C24600]" />
              </div>
            </div>

            {/* Módulo contiguo de ficha comercial */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#444444]/12 p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
                  Producto comercial · Gratitud Coffee
                </p>
                <h1 className="font-gratitud-display text-3xl font-bold text-[#222220] mt-1">
                  {MEDITATION_KIT.name}
                </h1>
                <p className="text-sm text-[#444444] mt-2 leading-relaxed">
                  {MEDITATION_KIT.subtitle}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFF1E8] border border-[#C24600]/20 text-xs text-[#7D2C00] flex items-start gap-2.5">
                <Info className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold">{MEDITATION_KIT.commercialStatus}</p>
                  <p>
                    {MEDITATION_KIT.priceStatus} · {MEDITATION_KIT.availabilityStatus} ·{' '}
                    {MEDITATION_KIT.shippingStatus}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-gratitud-display text-sm font-bold uppercase tracking-wider text-[#222220] mb-3">
                  Contenido documentado del kit
                </h2>
                <ul className="space-y-2.5">
                  {MEDITATION_KIT.contents.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#444444]">
                      <Check
                        className="w-4 h-4 text-[#34483C] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#444444]/12 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(MEDITATION_KIT.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#34483C] hover:bg-[#27372D] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  {MEDITATION_KIT.ctaLabel}
                </a>
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#222220] bg-[#ECEAE2] hover:bg-[#E0DDD3] rounded-lg transition-colors"
                >
                  Ver narrativa y forma de uso
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
