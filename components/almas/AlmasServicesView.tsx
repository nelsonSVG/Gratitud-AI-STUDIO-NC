import React from 'react';
import Image from 'next/image';
import { MapPin, MessageCircle, ShieldAlert, Video } from 'lucide-react';
import { ALMAS_SERVICES } from '@/lib/data/shared';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ASSETS, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { getAlmasServiceArtwork } from './almas-artwork';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function AlmasServicesView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        <EditorialSection tone="white" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionKicker brand="almas">Acompañamiento espiritual · Almas en Gratitud</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Servicios"
                accent=""
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E] max-w-2xl">
                Siete líneas de acompañamiento guiadas por Felipe Trujillo.
              </p>

              <div className="p-5 rounded-[14px] bg-[#FAF7F2] border border-[#DFD8CC] flex items-start gap-3 max-w-2xl">
                <ShieldAlert className="w-5 h-5 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                <p className="editorial-body text-xs sm:text-sm text-[#56554E]">
                  {FELIPE_PROFILE.disclaimer}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden border border-[#DFD8CC] bg-[#EFECE3]">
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
        </EditorialSection>

        <EditorialSection tone="ivory" borderBottom={false} containerClassName="py-12 lg:py-16 space-y-8">
          <CelestialDivider symbol="sun-moon" />

          <div className="space-y-5">
            {ALMAS_SERVICES.map((service, index) => {
              const artwork = getAlmasServiceArtwork(service.id);
              return (
                <article
                  key={service.id}
                  data-gsap-reveal
                  className="rounded-[16px] border border-[#DFD8CC] bg-white p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center hover:border-[#856632] transition-colors"
                >
                  <div className="md:col-span-8 flex flex-col sm:flex-row items-start gap-6">
                    <div className="relative aspect-square w-full max-w-56 sm:w-40 sm:h-40 sm:max-w-none rounded-[16px] bg-[#FAF7F2] border border-[#856632]/25 shrink-0 overflow-hidden">
                      <Image
                        src={artwork.src}
                        alt={artwork.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 640px) 100vw, 160px"
                        className="object-contain p-2.5 engraving-knockout"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#56554E]">
                        <span className="font-data text-[#856632]">0{index + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.modalityNote}</span>
                        {service.featuredIn2027Cycle && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#856632]">Incluido en ciclo 2027</span>
                          </>
                        )}
                      </div>
                      <h2 className="editorial-subheading text-2xl sm:text-[26px] text-[#26221C]">
                        {service.name}
                      </h2>
                      <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-2xl">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col sm:items-end justify-between gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-[#DFD8CC]">
                    <div className="text-xs text-[#56554E] sm:text-right space-y-1">
                      <p>{service.priceStatus}</p>
                      <p>{service.durationStatus}</p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(service.whatsappContext)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="almas-pill-cta inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                      Consultar una sesión
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

        </EditorialSection>

        {/* MODALIDAD: banda separada, fuera del sistema de tarjetas de servicios */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-14 lg:py-20">
          <div data-gsap-reveal className="mx-auto max-w-3xl space-y-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-12 bg-[#856632]/60" />
              <span className="inline-flex items-center gap-2 rounded-full border border-[#856632]/40 bg-[#FAF7F2] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                <Video className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                Virtual
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#856632]/40 bg-[#FAF7F2] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                Presencial
              </span>
              <span aria-hidden="true" className="h-px w-12 bg-[#856632]/60" />
            </div>
            <h2 className="editorial-subheading text-3xl sm:text-4xl text-[#26221C]">
              Modalidad virtual y presencial
            </h2>
            <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-xl mx-auto">
              Las sesiones se coordinan directamente con Felipe según tu momento y necesidad.
              Escríbenos con una breve descripción de lo que atraviesas para orientar la sesión
              más adecuada.
            </p>
            <div className="pt-1">
              <a
                href={buildWhatsAppUrl(
                  'Hola Felipe, quisiera orientación para saber qué sesión de Almas en Gratitud se ajusta mejor a mi momento.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="almas-pill-cta inline-flex items-center gap-2 px-7 py-3.5 text-sm whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                Consultar una sesión
              </a>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
