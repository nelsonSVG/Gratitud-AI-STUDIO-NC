'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Coffee,
  MapPin,
  MessageCircle,
  Sun,
  UserCheck,
} from 'lucide-react';
import { SHARED_EVENTS } from '@/lib/data/shared';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

type ExperienceFilter = 'all' | 'por_confirmar' | 'proximamente';

export function AlmasExperiencesView() {
  const [filter, setFilter] = useState<ExperienceFilter>('all');
  const [selectedQuickId, setSelectedQuickId] = useState<string>('ritual-solsticio-invierno');
  const [expandedId, setExpandedId] = useState<string | null>('ritual-solsticio-invierno');

  const visibleEvents = SHARED_EVENTS.filter((ev) => {
    if (filter === 'por_confirmar') return ev.status === 'por_confirmar';
    if (filter === 'proximamente') return ev.status === 'proximamente';
    return true;
  });

  const handleQuickJump = (targetId: string) => {
    setSelectedQuickId(targetId);
    setFilter('all');
    setExpandedId(targetId);
    setTimeout(() => {
      const el = document.getElementById(`exp-${targetId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
  };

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

              <div
                role="tablist"
                aria-label="Filtrar experiencias"
                className="flex flex-wrap items-center gap-2 pt-2"
              >
                {(
                  [
                    { id: 'all', label: `Todas (${SHARED_EVENTS.length})` },
                    { id: 'por_confirmar', label: 'Por confirmar' },
                    { id: 'proximamente', label: 'Próximamente' },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={
                        active
                          ? 'almas-pill-cta px-4 py-2 text-xs whitespace-nowrap'
                          : 'oryzo-ghost-btn px-4 py-2 text-xs whitespace-nowrap'
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative aspect-[4/3] w-full max-w-[380px]">
                <Image
                  src={ASSETS.editorial.lineartAgendaTarot}
                  alt="Grabado de cartas Sol y Luna con órbitas celestes para experiencias de Almas en Gratitud"
                  fill
                  priority
                  sizes="380px"
                  className="object-contain engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* CALENDARIO RÁPIDO */}
        <EditorialSection tone="ivory" containerClassName="py-5">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#856632] inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              Calendario rápido · Selecciona una fecha para ir al detalle
            </p>
            <div className="flex md:grid md:grid-cols-3 gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
              {SHARED_EVENTS.map((ev) => {
                const isSelected = selectedQuickId === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => handleQuickJump(ev.id)}
                    className={`snap-start shrink-0 min-w-[230px] md:min-w-0 text-left rounded-[14px] px-3.5 py-2.5 border transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'bg-[#221E19] text-[#FAF7F2] border-[#221E19]'
                        : 'bg-white text-[#26221C] border-[#DFD8CC] hover:border-[#856632]'
                    }`}
                  >
                    <div
                      className={`w-12 h-11 rounded-[10px] flex flex-col items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-white/15 border-white/25 text-white'
                          : 'bg-[#FAF7F2] border-[#DFD8CC] text-[#26221C]'
                      }`}
                    >
                      <span className="font-data text-sm font-semibold leading-none">
                        {ev.dateShortDay}
                      </span>
                      <span
                        className={`text-[9px] font-semibold uppercase mt-0.5 ${
                          isSelected ? 'text-[#C6A56D]' : 'text-[#856632]'
                        }`}
                      >
                        {ev.dateShortMonth}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-[10px] font-semibold uppercase truncate ${
                          isSelected ? 'text-[#C6A56D]' : 'text-[#856632]'
                        }`}
                      >
                        {ev.organizerLabel}
                      </p>
                      <p className="editorial-subheading text-xs truncate mt-0.5">{ev.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </EditorialSection>

        <EditorialSection tone="ivory" borderBottom={false} containerClassName="py-12 lg:py-16">
          <div className="space-y-6">
            {visibleEvents.map((ev, idx) => {
              const isComingSoon = ev.status === 'proximamente';
              const isExpanded = expandedId === ev.id;
              const isFocused = selectedQuickId === ev.id;

              return (
                <article
                  key={ev.id}
                  id={`exp-${ev.id}`}
                  data-gsap-reveal
                  className={`rounded-[16px] border bg-white overflow-hidden grid lg:grid-cols-12 items-stretch transition-colors ${
                    isFocused
                      ? 'border-[#C24600] ring-1 ring-[#C24600]/20'
                      : 'border-[#DFD8CC]'
                  }`}
                >
                  <div className="lg:col-span-4 relative min-h-[240px] bg-[#EFECE3] overflow-hidden">
                    {ev.imagePath && (
                      <Image
                        src={ev.imagePath}
                        alt={ev.title}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 440px"
                        className="object-cover"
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
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-[#856632]">{ev.dateTimeLabel}</span>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#26221C] border-b border-[#856632]/45 pb-0.5 hover:text-[#856632] transition-colors"
                        >
                          {isExpanded ? 'Ocultar condiciones' : 'Ver condiciones y detalles'}
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2">
                          <h2 className="editorial-subheading text-2xl sm:text-3xl text-[#26221C]">
                            {ev.title}
                          </h2>
                          <p className="text-xs font-medium text-[#56554E]">{ev.subtitle}</p>
                          <p className="editorial-body text-sm sm:text-base text-[#26221C]/85 pt-1">
                            {ev.description}
                          </p>
                        </div>
                        <div className="hidden sm:block relative w-28 h-28 rounded-[14px] bg-[#FAF7F2] border border-[#856632]/25 shrink-0 overflow-hidden">
                          <Image
                            src={
                              ev.id === 'ritual-solsticio-invierno'
                                ? ASSETS.editorial.almasSomaticaCuenco
                                : ev.id === 'experiencia-arcano-2027'
                                  ? ASSETS.editorial.almasConstelacionesAstrolabio
                                  : ASSETS.editorial.catasBotanicalBranch
                            }
                            alt={`Grabado simbólico para ${ev.title}`}
                            fill
                            loading="eager"
                            sizes="112px"
                            className="object-contain p-2 engraving-knockout"
                            referrerPolicy="no-referrer"
                          />
                        </div>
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

                      {isExpanded && (
                        <div className="p-5 rounded-[12px] bg-[#FAF7F2] border border-[#DFD8CC] space-y-2">
                          <p className="text-xs font-semibold text-[#26221C] flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                            Detalles anunciados y alcance
                          </p>
                          <p className="editorial-body text-xs sm:text-sm text-[#56554E]">{ev.yearStatus}</p>
                          <p className="text-xs font-semibold text-[#26221C]">
                            {ev.priceLabel} · {ev.capacityLabel}
                          </p>
                          <p className="editorial-body text-xs text-[#56554E]">{ev.conditionsNote}</p>
                        </div>
                      )}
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
                        href={ROUTES.gratitud.espacio}
                        className="text-xs font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-0.5 hover:text-[#C24600] transition-colors"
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
      </main>
    </GsapScrollScope>
  );
}
