'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Coffee, Images, MapPin, MessageCircle, Sun, UserCheck } from 'lucide-react';
import { SHARED_EVENTS } from '@/lib/data/shared';
import { CROSS_SITE, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import { AlmasGallery } from './AlmasGallery';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function AlmasExperiencesView() {
  // En Experiencias (Almas) vive solo el Ritual de Solsticio de Invierno.
  // La Inauguración de Armonía es un evento de Gratitud Coffee y sigue en su agenda.
  const visibleEvents = SHARED_EVENTS.filter((ev) => ev.organizerBrand === 'almas');

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        <EditorialSection tone="white" containerClassName="py-10 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <SectionKicker brand="almas">Experiencias y calendario · Almas en Gratitud</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Rituales, encuentros"
                accent="y ciclos de renovación"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-lead text-base sm:text-lg text-[#56554E] max-w-2xl">
                Cada actividad distingue explícitamente qué marca organiza y el lugar previsto. No se
                venden entradas en línea ni se muestran contadores de cupos restantes.
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[440px]">
                <VisualArtwork
                  name="almasTarotConstellations"
                  priority
                  expandable={false}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        <EditorialSection tone="ivory" containerClassName="py-12 lg:py-16">
          <div className="space-y-6">
            {visibleEvents.map((ev, idx) => {
              const isComingSoon = ev.status === 'proximamente';
              return (
                <article
                  key={ev.id}
                  id={`exp-${ev.id}`}
                  data-gsap-reveal
                  className="rounded-[16px] border border-[#DFD8CC] bg-white overflow-hidden grid lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-4 relative min-h-[240px] bg-[#EFECE3] overflow-hidden">
                    {ev.imagePath && (
                      <Image
                        src={ev.imagePath}
                        alt={ev.title}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 440px"
                        className={ev.imageFit === 'contain' ? 'object-contain p-3 sm:p-4' : 'object-cover'}
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#221E19]/85 via-[#221E19]/20 to-transparent"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C6A56D]">
                          {isComingSoon ? 'Próximamente' : 'Por confirmar'}
                        </p>
                        <p className="font-data text-3xl font-medium leading-none mt-1 text-white">
                          {ev.dateShortDay}{' '}
                          <span className="text-xs font-semibold uppercase text-white/85">
                            {ev.dateShortMonth}
                          </span>
                        </p>
                      </div>
                      {ev.organizerBrand === 'almas' ? (
                        <Sun className="w-6 h-6 text-white" strokeWidth={1.5} aria-hidden="true" />
                      ) : (
                        <Coffee className="w-6 h-6 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <span className="text-xs font-semibold text-[#856632]">{ev.dateTimeLabel}</span>
                      <div className="space-y-2">
                        <h2 className="editorial-subheading text-2xl sm:text-3xl text-[#26221C]">
                          {ev.title}
                        </h2>
                        <p className="text-xs font-medium text-[#56554E]">{ev.subtitle}</p>
                        <p className="editorial-body text-sm sm:text-base text-[#26221C]/85 pt-1">
                          {ev.description}
                        </p>
                      </div>

                      <dl className="pt-4 border-t border-[#DFD8CC] grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-2.5">
                          <UserCheck className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                          <div>
                            <dt className="text-[11px] font-semibold uppercase text-[#56554E]">Organiza</dt>
                            <dd className="text-xs font-medium text-[#26221C] mt-0.5">
                              {ev.organizerLabel}
                            </dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                          <div>
                            <dt className="text-[11px] font-semibold uppercase text-[#56554E]">Lugar</dt>
                            <dd className="text-xs font-medium text-[#26221C] mt-0.5">
                              {ev.venueLabel}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      <div className="p-5 rounded-[12px] bg-[#FAF7F2] border border-[#DFD8CC] space-y-2">
                        <p className="text-xs font-semibold text-[#26221C] flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                          Detalles anunciados y alcance
                        </p>
                        <p className="editorial-body text-xs sm:text-sm text-[#56554E]">{ev.yearStatus}</p>
                        <p className="text-xs font-semibold text-[#26221C]">
                          {ev.priceLabel} · {ev.capacityLabel}
                        </p>
                        <p className="text-xs text-[#56554E]">{ev.conditionsNote}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#DFD8CC] flex flex-wrap items-center justify-between gap-4">
                      {isComingSoon ? (
                        <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#56554E] rounded-full border border-[#DFD8CC] bg-[#FAF7F2]">
                          Próximamente · Propuesta en preparación
                        </span>
                      ) : (
                        <a
                          href={buildWhatsAppUrl(ev.whatsappContext)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                          {ev.ctaLabel}
                        </a>
                      )}
                      <Link
                        href={CROSS_SITE.gratitud.espacio}
                        className="text-xs font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-0.5 hover:text-[#FF6100] transition-colors"
                      >
                        Ver espacio de Gratitud Coffee
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </EditorialSection>

        {/* GALERÍA */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-12 lg:py-16">
          <div className="mb-10">
            <CelestialDivider brand="almas" symbol="star" />
          </div>
          <div className="mb-10 max-w-2xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#856632] inline-flex items-center gap-1.5">
              <Images className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              Galería · Registros de encuentros
            </p>
            <EditorialHeadline
              size="section"
              before="Momentos que ya"
              accent="vivimos juntos"
              accentStyle="italic"
              accentColorClass="text-[#856632]"
            />
            <p className="editorial-body text-sm sm:text-base text-[#56554E]">
              Fotografías y registros visuales de las experiencias, rituales y encuentros realizados
              en el espacio de Gratitud Coffee. Toca cualquier imagen para verla en grande.
            </p>
          </div>
          <AlmasGallery />
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
