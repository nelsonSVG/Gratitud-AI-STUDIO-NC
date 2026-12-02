import React from 'react';
import Image from 'next/image';
import { MessageCircle, ShieldAlert } from 'lucide-react';
import { ALMAS_SERVICES } from '@/lib/data/shared';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ASSETS, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { HolisticMotifIcon, RadiantSunMotif, SacredCircleMotif } from './SacredGeometry';
import { HolisticPlate, PhilosophySymbolArt } from '@/components/shared/HolisticLineArt';

export function AlmasServicesView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
        <section className="bg-white border-b border-dashed border-[#D6D1C7]">
          <div className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <HolisticPlate tone="ivory" className="p-2 rounded-[10px]">
                  <RadiantSunMotif className="w-7 h-7 text-[#FF6100]" />
                </HolisticPlate>
                <p className="oryzo-label text-xs text-[#C24600]">
                  Acompañamiento espiritual · Almas en Gratitud
                </p>
              </div>
              <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.4rem] text-[#29251F] text-balance">
                Servicios para revisión y consulta
              </h1>
              <p className="oryzo-body-lead text-base sm:text-xl text-[#5A5A56] max-w-2xl">
                Siete líneas de acompañamiento guiadas por Felipe Trujillo. No se publican tarifas
                fijas, duraciones ni promesas de resultados en esta etapa; cada consulta se acuerda
                directamente según tu momento y necesidad.
              </p>

              <div className="p-5 rounded-[12px] bg-[#FAF7F2] border border-dashed border-[#856632]/40 flex items-start gap-3 max-w-2xl">
                <ShieldAlert className="w-5 h-5 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <p className="oryzo-body text-xs sm:text-sm text-[#5A5A56]">
                  {FELIPE_PROFILE.disclaimer}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#ECEAE2]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.almasSesionesEspiritual}
                    alt="Mesa de acompañamiento espiritual con tarot, cuarzo, símbolo solar y taza de café"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="space-y-[18px]">
            {ALMAS_SERVICES.map((service, index) => (
              <article
                key={service.id}
                data-gsap-reveal
                className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center hover:border-[#FF6100] transition-colors"
              >
                <div className="md:col-span-8 flex flex-col sm:flex-row items-start gap-5">
                  <HolisticPlate tone="ivory" className="p-3 shrink-0">
                    <HolisticMotifIcon motifId={service.motifId} className="w-24 h-24" />
                  </HolisticPlate>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 oryzo-label text-[11px] text-[#5A5A56]">
                      <span className="font-data text-[#C24600]">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.modalityNote}</span>
                      {service.featuredIn2027Cycle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#C24600]">Incluido en ciclo 2027</span>
                        </>
                      )}
                    </div>
                    <h2 className="oryzo-heading-sm text-2xl sm:text-[26px] text-[#29251F]">
                      {service.name}
                    </h2>
                    <p className="oryzo-body text-sm sm:text-base text-[#5A5A56] max-w-2xl">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-4 flex flex-col sm:items-end justify-between gap-4 pt-4 md:pt-0 border-t border-dashed md:border-t-0 border-[#D6D1C7]">
                  <div className="oryzo-legal text-[10px] text-[#5A5A56] sm:text-right space-y-1">
                    <p>{service.priceStatus}</p>
                    <p>{service.durationStatus}</p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(service.whatsappContext)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="almas-pill-cta inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                    Consultar una sesión
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="w-full px-5 sm:px-8 lg:px-12 pb-16">
          <div className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <HolisticPlate tone="ivory" className="p-2.5 shrink-0">
                <PhilosophySymbolArt className="w-16 h-16" />
              </HolisticPlate>
              <div className="space-y-1.5">
                <h2 className="oryzo-heading-sm text-2xl text-[#29251F]">
                  ¿No sabes qué modalidad elegir?
                </h2>
                <p className="oryzo-body text-sm sm:text-base text-[#5A5A56] max-w-xl">
                  Escríbenos con una breve descripción de lo que atraviesas para orientar la sesión
                  más adecuada.
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hola Felipe, quisiera orientación para saber qué sesión de Almas en Gratitud se ajusta mejor a mi momento.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-xs whitespace-nowrap shrink-0"
            >
              Consultar una sesión
            </a>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
