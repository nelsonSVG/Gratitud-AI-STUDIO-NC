'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, CalendarDays, ChevronDown, ChevronUp, MapPin, MessageCircle, UserCheck } from 'lucide-react';
import { SHARED_EVENTS } from '@/lib/data/shared';
import { ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeRitualSunMotif, LunarCycleMotif, RadiantSunMotif } from './SacredGeometry';
import {
  AstrolabeCycle2027Art,
  HolisticPlate,
  OriginMountainSunArt,
  SolsticePolarityArt,
} from '@/components/shared/HolisticLineArt';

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
      <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
        <section className="bg-white border-b border-dashed border-[#D6D1C7]">
          <div className="w-full px-5 sm:px-8 lg:px-12 py-10 lg:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3.5">
              <LunarCycleMotif className="w-32 h-8 text-[#856632]" />
              <p className="oryzo-label text-xs text-[#856632]">
                Experiencias y calendario · Almas en Gratitud
              </p>
              <h1 className="oryzo-display text-3xl sm:text-5xl lg:text-[3.35rem] text-[#29251F] text-balance">
                Rituales, encuentros y ciclos de renovación
              </h1>
              <p className="oryzo-body-lead text-base sm:text-lg text-[#5A5A56]">
                Cada actividad distingue explícitamente qué marca organiza y el lugar previsto. No se
                venden entradas en línea ni se muestran contadores de cupos restantes.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar experiencias"
              className="flex flex-wrap items-center gap-2 shrink-0"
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

          {/* CALENDARIO RÁPIDO VISIBLE PARA MOBILE Y DESKTOP */}
          <div className="bg-[#FAF7F2] border-t border-dashed border-[#D6D1C7]">
            <div className="w-full px-5 sm:px-8 lg:px-12 py-4 space-y-2.5">
              <p className="oryzo-label text-[11px] text-[#856632] inline-flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                Calendario rápido · Selecciona una fecha para saltar al detalle
              </p>
              <div className="flex md:grid md:grid-cols-3 gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
                {SHARED_EVENTS.map((ev) => {
                  const isSelected = selectedQuickId === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => handleQuickJump(ev.id)}
                      className={`snap-start shrink-0 min-w-[230px] md:min-w-0 text-left rounded-[12px] px-3.5 py-2.5 border transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[#29251F] text-[#FAF7F2] border-[#29251F]'
                          : 'bg-white text-[#29251F] border-[#D6D1C7] hover:border-[#856632]'
                      }`}
                    >
                      <div
                        className={`w-12 h-11 rounded-[8px] flex flex-col items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-white/15 border-white/25 text-white'
                            : 'bg-[#FAF7F2] border-[#D6D1C7] text-[#29251F]'
                        }`}
                      >
                        <span className="font-data text-sm font-semibold leading-none">
                          {ev.dateShortDay}
                        </span>
                        <span
                          className={`oryzo-label text-[9px] mt-0.5 ${
                            isSelected ? 'text-[#C6A56D]' : 'text-[#856632]'
                          }`}
                        >
                          {ev.dateShortMonth}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`oryzo-label text-[9px] truncate ${
                            isSelected ? 'text-[#C6A56D]' : 'text-[#856632]'
                          }`}
                        >
                          {ev.organizerLabel}
                        </p>
                        <p className="oryzo-heading-sm text-xs truncate mt-0.5">{ev.title}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="space-y-[18px]">
            {visibleEvents.map((ev, idx) => {
              const isComingSoon = ev.status === 'proximamente';
              const isExpanded = expandedId === ev.id;
              const isFocused = selectedQuickId === ev.id;

              return (
                <article
                  key={ev.id}
                  id={`exp-${ev.id}`}
                  data-gsap-reveal
                  className={`rounded-[12px] border bg-white overflow-hidden grid lg:grid-cols-12 items-stretch transition-colors ${
                    isFocused
                      ? 'border-[#FF6100] ring-1 ring-[#FF6100]/25'
                      : 'border-dashed border-[#D6D1C7]'
                  }`}
                >
                  <div className="lg:col-span-4 relative min-h-[240px] bg-[#ECEAE2] overflow-hidden">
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
                      className="absolute inset-0 bg-gradient-to-t from-[#29251F]/85 via-[#29251F]/20 to-transparent"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                      <div>
                        <p className="oryzo-label text-[11px] text-[#C6A56D]">
                          {isComingSoon ? 'Próximamente' : 'Por confirmar'}
                        </p>
                        <p className="font-data text-3xl font-medium leading-none mt-1 text-white">
                          {ev.dateShortDay}{' '}
                          <span className="oryzo-label text-xs text-white/85">
                            {ev.dateShortMonth}
                          </span>
                        </p>
                      </div>
                      {ev.organizerBrand === 'almas' ? (
                        <RadiantSunMotif className="w-7 h-7 text-white" />
                      ) : (
                        <CoffeeRitualSunMotif className="w-7 h-7 text-[#C6A56D]" />
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="oryzo-label text-xs text-[#856632]">{ev.dateTimeLabel}</span>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                          className="oryzo-label inline-flex items-center gap-1.5 text-xs text-[#29251F] border-b border-[#856632]/50 pb-0.5 hover:text-[#856632] transition-colors"
                        >
                          {isExpanded ? 'Ocultar condiciones' : 'Ver condiciones y detalles'}
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2">
                          <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#29251F]">
                            {ev.title}
                          </h2>
                          <p className="oryzo-label text-xs text-[#5A5A56]">{ev.subtitle}</p>
                          <p className="oryzo-body text-sm sm:text-base text-[#29251F]/85 pt-1">
                            {ev.description}
                          </p>
                        </div>
                        <HolisticPlate tone="ivory" className="hidden sm:flex p-3 shrink-0">
                          {ev.id === 'ritual-solsticio-invierno' ? (
                            <SolsticePolarityArt className="w-16 h-16" />
                          ) : ev.id === 'experiencia-arcano-2027' ? (
                            <AstrolabeCycle2027Art className="w-16 h-16" />
                          ) : (
                            <OriginMountainSunArt className="w-16 h-16" />
                          )}
                        </HolisticPlate>
                      </div>

                      <dl className="pt-4 border-t border-dashed border-[#D6D1C7] grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-2.5">
                          <UserCheck className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                          <div>
                            <dt className="oryzo-label text-[10px] text-[#5A5A56]">Organiza</dt>
                            <dd className="oryzo-label text-xs text-[#29251F] mt-0.5">
                              {ev.organizerLabel}
                            </dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                          <div>
                            <dt className="oryzo-label text-[10px] text-[#5A5A56]">Lugar</dt>
                            <dd className="oryzo-label text-xs text-[#29251F] mt-0.5">
                              {ev.venueLabel}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      {isExpanded && (
                        <div className="p-5 rounded-[12px] bg-[#FAF7F2] border border-dashed border-[#D6D1C7] space-y-2">
                          <p className="oryzo-label text-xs text-[#29251F] flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#856632]" strokeWidth={1.5} aria-hidden="true" />
                            Detalles anunciados y alcance
                          </p>
                          <p className="oryzo-body text-xs sm:text-sm text-[#5A5A56]">{ev.yearStatus}</p>
                          <p className="oryzo-label text-xs text-[#29251F]">
                            {ev.priceLabel} · {ev.capacityLabel}
                          </p>
                          <p className="oryzo-body text-xs text-[#5A5A56]">{ev.conditionsNote}</p>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-dashed border-[#D6D1C7] flex flex-wrap items-center justify-between gap-4">
                      {isComingSoon ? (
                        <span className="oryzo-label inline-flex items-center px-4 py-2 text-xs text-[#5A5A56] rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#FAF7F2]">
                          Próximamente · Propuesta en preparación
                        </span>
                      ) : (
                        <a
                          href={buildWhatsAppUrl(ev.whatsappContext)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                          {ev.ctaLabel}
                        </a>
                      )}
                      <Link
                        href={ROUTES.gratitud.espacio}
                        className="oryzo-label text-xs text-[#34483C] border-b border-[#34483C]/60 pb-0.5 hover:text-[#C24600] transition-colors"
                      >
                        Ver espacio de Gratitud Coffee
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
