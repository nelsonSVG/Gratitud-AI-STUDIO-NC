'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Gift,
  MapPin,
  MessageCircle,
  UserCheck,
} from 'lucide-react';
import { SHARED_EVENTS, TASTING_MODALITIES } from '@/lib/data/shared';
import { ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeRitualSunMotif, RadiantSunMotif } from '@/components/almas/SacredGeometry';
import {
  AstrolabeCycle2027Art,
  HolisticPlate,
  OriginMountainSunArt,
  SolsticePolarityArt,
  TastingModalityIllustration,
} from '@/components/shared/HolisticLineArt';

type AgendaFilter = 'all' | 'eventos' | 'catas' | 'almas' | 'por_confirmar';

export function AgendaGratitudView() {
  const [filter, setFilter] = useState<AgendaFilter>('all');
  const [selectedQuickId, setSelectedQuickId] = useState<string>('ritual-solsticio-invierno');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const showEventsSection = filter !== 'catas';
  const showTastingsSection = filter === 'all' || filter === 'catas';

  const visibleEvents = SHARED_EVENTS.filter((ev) => {
    if (filter === 'almas') return ev.organizerBrand === 'almas';
    if (filter === 'por_confirmar') return ev.status === 'por_confirmar';
    if (filter === 'eventos') return true;
    return true;
  });

  const handleQuickJump = (targetId: string, isTasting?: boolean) => {
    setSelectedQuickId(targetId);
    if (isTasting) {
      if (filter !== 'all' && filter !== 'catas') setFilter('all');
      const el = document.getElementById('bloque-catas-agenda');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (filter === 'catas') setFilter('all');
    setExpandedId(targetId);
    setTimeout(() => {
      const el = document.getElementById(`evento-${targetId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
  };

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F6F5F0] text-[#222220]">
        {/* CABECERA UNIFICADA DE AGENDA, EVENTOS Y CATAS */}
        <section className="bg-white border-b border-dashed border-[#D6D1C7]">
          <div className="w-full px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3.5 max-w-2xl">
                <div className="flex items-center gap-3">
                  <HolisticPlate className="p-2 rounded-[10px]">
                    <CoffeeRitualSunMotif className="w-7 h-7 text-[#FF6100]" />
                  </HolisticPlate>
                  <p className="oryzo-label text-xs text-[#C24600]">
                    Agenda unificada · Eventos y experiencias de café
                  </p>
                </div>
                <h1 className="oryzo-display text-3xl sm:text-5xl lg:text-[3.35rem] text-[#222220] text-balance">
                  Calendario de encuentros, rituales y catas
                </h1>
                <p className="oryzo-body-lead text-base sm:text-lg text-[#5A5A56]">
                  Aquí conviven la programación del espacio en Modelia (distinguiendo qué marca
                  organiza) y nuestras cuatro modalidades de cata bajo demanda.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filtrar agenda y catas"
                className="flex flex-wrap items-center gap-2 shrink-0"
              >
                {(
                  [
                    { id: 'all', label: 'Todo' },
                    { id: 'eventos', label: `Eventos (${SHARED_EVENTS.length})` },
                    { id: 'catas', label: `Catas (${TASTING_MODALITIES.length})` },
                    { id: 'almas', label: 'Organiza Almas' },
                    { id: 'por_confirmar', label: 'Por confirmar' },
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
                          ? 'oryzo-pill-cta px-4 py-2 text-xs whitespace-nowrap'
                          : 'oryzo-ghost-btn px-4 py-2 text-xs whitespace-nowrap'
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CALENDARIO RÁPIDO VISIBLE Y ERGONOMICO PARA MOBILE Y DESKTOP */}
          <div className="bg-[#FAF7F2] border-t border-dashed border-[#D6D1C7]">
            <div className="w-full px-5 sm:px-8 lg:px-12 py-4 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <p className="oryzo-label text-[11px] text-[#C24600] inline-flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
                  Calendario rápido · Toca una fecha o experiencia para saltar directo
                </p>
                <span className="hidden sm:inline oryzo-legal text-[10px] text-[#5A5A56]">
                  {SHARED_EVENTS.length} eventos · {TASTING_MODALITIES.length} modalidades de cata
                </span>
              </div>

              <div
                role="region"
                aria-label="Navegador rápido de fechas en el calendario"
                className="flex md:grid md:grid-cols-4 gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
              >
                {SHARED_EVENTS.map((ev) => {
                  const isSelected = selectedQuickId === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => handleQuickJump(ev.id)}
                      className={`snap-start shrink-0 min-w-[220px] md:min-w-0 text-left rounded-[12px] px-3.5 py-2.5 border transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[#C24600] text-white border-[#FF6100] shadow-sm'
                          : 'bg-white text-[#222220] border-[#D6D1C7] hover:border-[#FF6100]'
                      }`}
                    >
                      <div
                        className={`w-12 h-11 rounded-[8px] flex flex-col items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-white/15 border-white/25 text-white'
                            : 'bg-[#FFF7F1] border-[#FF6100]/30 text-[#222220]'
                        }`}
                      >
                        <span className="font-data text-sm font-semibold leading-none">
                          {ev.dateShortDay}
                        </span>
                        <span
                          className={`oryzo-label text-[9px] mt-0.5 ${
                            isSelected ? 'text-[#FFE2CE]' : 'text-[#C24600]'
                          }`}
                        >
                          {ev.dateShortMonth}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`oryzo-label text-[9px] truncate ${
                            isSelected ? 'text-[#FFE2CE]' : 'text-[#C24600]'
                          }`}
                        >
                          {ev.organizerLabel}
                        </p>
                        <p className="oryzo-heading-sm text-xs truncate mt-0.5">{ev.title}</p>
                      </div>
                    </button>
                  );
                })}

                {/* Acceso rápido directo en el calendario a Catas a la medida */}
                <button
                  type="button"
                  onClick={() => handleQuickJump('catas-a-la-medida', true)}
                  className={`snap-start shrink-0 min-w-[220px] md:min-w-0 text-left rounded-[12px] px-3.5 py-2.5 border transition-all flex items-center gap-3 ${
                    selectedQuickId === 'catas-a-la-medida'
                      ? 'bg-[#C24600] text-white border-[#C24600] shadow-sm'
                      : 'bg-white text-[#222220] border-[#D6D1C7] hover:border-[#C24600]'
                  }`}
                >
                  <div
                    className={`w-12 h-11 rounded-[8px] flex flex-col items-center justify-center shrink-0 border ${
                      selectedQuickId === 'catas-a-la-medida'
                        ? 'bg-white/15 border-white/25 text-white'
                        : 'bg-[#FFF1E8] border-[#F0D3C0] text-[#C24600]'
                    }`}
                  >
                    <Gift className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    <span className="oryzo-label text-[8px] mt-0.5">BAJO CITA</span>
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`oryzo-label text-[9px] truncate ${
                        selectedQuickId === 'catas-a-la-medida' ? 'text-white/90' : 'text-[#C24600]'
                      }`}
                    >
                      Gratitud Coffee
                    </p>
                    <p className="oryzo-heading-sm text-xs truncate mt-0.5">
                      Catas (4 modalidades)
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* LISTADO DE EVENTOS Y RITUALES */}
        {showEventsSection && (
          <section className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-14 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="oryzo-heading-sm text-xl sm:text-2xl text-[#222220]">
                Eventos y encuentros programados
              </h2>
              <span className="oryzo-label text-xs text-[#5A5A56]">
                {visibleEvents.length}{' '}
                {visibleEvents.length === 1 ? 'actividad listada' : 'actividades listadas'}
              </span>
            </div>

            <div className="space-y-[18px]">
              {visibleEvents.map((ev, idx) => {
                const isComingSoon = ev.status === 'proximamente';
                const isExpanded = expandedId === ev.id;
                const isFocused = selectedQuickId === ev.id;

                return (
                  <article
                    key={ev.id}
                    id={`evento-${ev.id}`}
                    data-gsap-reveal
                    className={`rounded-[12px] border bg-white overflow-hidden grid lg:grid-cols-12 items-stretch transition-colors ${
                      isFocused
                        ? 'border-[#FF6100] ring-1 ring-[#FF6100]/25'
                        : 'border-dashed border-[#D6D1C7]'
                    }`}
                  >
                    <div className="lg:col-span-4 relative min-h-[230px] bg-[#ECEAE2] overflow-hidden">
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
                        className="absolute inset-0 bg-gradient-to-t from-[#222220]/85 via-[#222220]/20 to-transparent"
                      />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                        <div>
                          <p className="oryzo-label text-[11px] text-[#FFD3B8]">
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
                          <RadiantSunMotif className="w-7 h-7 text-[#FFB98C]" />
                        ) : (
                          <CoffeeRitualSunMotif className="w-7 h-7 text-[#FFD3B8]" />
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="oryzo-label text-xs text-[#C24600]">
                            {ev.dateTimeLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                            className="oryzo-label inline-flex items-center gap-1.5 text-xs text-[#C24600] border-b border-[#FF6100]/50 pb-0.5 hover:text-[#222220] hover:border-[#222220] transition-colors"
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
                          <div className="space-y-1.5">
                            <h3 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#222220]">
                              {ev.title}
                            </h3>
                            <p className="oryzo-label text-xs text-[#5A5A56]">{ev.subtitle}</p>
                            <p className="oryzo-body text-sm sm:text-base text-[#222220]/85 pt-1">
                              {ev.description}
                            </p>
                          </div>
                          <HolisticPlate className="hidden sm:flex p-3 shrink-0">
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
                            <UserCheck className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                            <div>
                              <dt className="oryzo-label text-[10px] text-[#5A5A56]">Organiza</dt>
                              <dd className="oryzo-label text-xs text-[#222220] mt-0.5">
                                {ev.organizerLabel}
                              </dd>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                            <div>
                              <dt className="oryzo-label text-[10px] text-[#5A5A56]">Lugar</dt>
                              <dd className="oryzo-label text-xs text-[#222220] mt-0.5">
                                {ev.venueLabel}
                              </dd>
                            </div>
                          </div>
                        </dl>

                        {isExpanded && (
                          <div className="p-5 rounded-[12px] bg-[#F6F5F0] border border-dashed border-[#D6D1C7] space-y-2">
                            <p className="oryzo-label text-xs text-[#222220] flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                              Estado y condiciones anunciadas
                            </p>
                            <p className="oryzo-body text-xs sm:text-sm text-[#5A5A56]">
                              {ev.yearStatus}
                            </p>
                            <p className="oryzo-label text-xs text-[#222220]">
                              {ev.priceLabel} · {ev.capacityLabel}
                            </p>
                            <p className="oryzo-body text-xs text-[#5A5A56]">{ev.conditionsNote}</p>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-dashed border-[#D6D1C7] flex flex-wrap items-center justify-between gap-4">
                        {isComingSoon ? (
                          <span className="oryzo-label inline-flex items-center px-4 py-2 text-xs text-[#5A5A56] rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0]">
                            Próximamente · Sin reservas ni venta activa
                          </span>
                        ) : (
                          <a
                            href={buildWhatsAppUrl(ev.whatsappContext)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                            {ev.ctaLabel}
                          </a>
                        )}

                        {ev.organizerBrand === 'almas' && (
                          <Link
                            href={ROUTES.almas.experiencias}
                            className="oryzo-label text-xs text-[#856632] border-b border-[#856632]/60 pb-0.5 hover:text-[#29251F] transition-colors"
                          >
                            Ver en Almas en Gratitud
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* BLOQUE INTEGRADO: CATAS Y EXPERIENCIAS BAJO DEMANDA */}
        {showTastingsSection && (
          <section
            id="bloque-catas-agenda"
            className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16 bg-white border-t border-dashed border-[#D6D1C7]"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="space-y-2 max-w-2xl">
                <p className="oryzo-label text-xs text-[#C24600]">
                  Catas privadas, regalos y grupos · Fecha acordada
                </p>
                <h2 className="oryzo-heading text-2xl sm:text-3xl text-[#222220]">
                  Experiencias de cata para agendar a la medida
                </h2>
                <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                  A diferencia de los rituales con fecha colectiva, nuestras cuatro modalidades de
                  cata se coordinan según tu disponibilidad y número de participantes.
                </p>
              </div>
              <Link
                href={ROUTES.gratitud.catas}
                className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap shrink-0"
              >
                Abrir simulador y detalles de cata
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
              {TASTING_MODALITIES.map((mod) => (
                <div
                  key={mod.id}
                  data-gsap-reveal
                  className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="inline-flex rounded-[12px] bg-[#FFF7F1] border border-dashed border-[#FF6100]/30 p-2">
                      <TastingModalityIllustration modalityId={mod.id} className="w-12 h-12" />
                    </div>
                    <p className="oryzo-label text-[10px] text-[#C24600]">Modalidad de cata</p>
                    <h3 className="oryzo-heading-sm text-xl text-[#222220]">{mod.title}</h3>
                    <p className="oryzo-label text-[11px] text-[#34483C]">{mod.audience}</p>
                    <p className="oryzo-body text-xs sm:text-sm text-[#5A5A56]">{mod.description}</p>
                  </div>
                  <div className="pt-3 border-t border-dashed border-[#D6D1C7] flex items-center justify-between gap-2">
                    <span className="oryzo-legal text-[9px] text-[#5A5A56]">
                      {mod.suggestedFormat}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </GsapScrollScope>
  );
}
