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
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeRitualSunMotif, RadiantSunMotif } from '@/components/almas/SacredGeometry';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

type AgendaFilter = 'all' | 'eventos' | 'catas' | 'almas' | 'por_confirmar';

export function AgendaGratitudView({ initialEventId }: { initialEventId?: string }) {
  const validInitialId =
    initialEventId && SHARED_EVENTS.some((e) => e.id === initialEventId)
      ? initialEventId
      : 'ritual-solsticio-invierno';
  const [filter, setFilter] = useState<AgendaFilter>('all');
  const [selectedQuickId, setSelectedQuickId] = useState<string>(validInitialId);
  const [expandedId, setExpandedId] = useState<string | null>(
    initialEventId && SHARED_EVENTS.some((e) => e.id === initialEventId) ? initialEventId : null
  );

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
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        {/* CABECERA EDITORIAL CON GRABADO DE CARTAS SOL & LUNA */}
        <EditorialSection tone="paper" containerClassName="py-10 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionKicker>Agenda unificada · Ciclos, encuentros y catas</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Calendario de encuentros,"
                accent="rituales y catas"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-lead text-base sm:text-lg text-[#56554E] max-w-2xl">
                Aquí conviven la programación del espacio en Modelia (distinguiendo qué marca
                organiza) y nuestras cuatro modalidades de cata bajo demanda.
              </p>

              <div
                role="tablist"
                aria-label="Filtrar agenda y catas"
                className="flex flex-wrap items-center gap-2 pt-2"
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

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative aspect-[4/3] w-full max-w-[400px]">
                <Image
                  src={ASSETS.editorial.lineartAgendaTarot}
                  alt="Grabado editorial con cartas del Sol y la Luna, órbitas punteadas y taza de café"
                  fill
                  priority
                  sizes="400px"
                  className="object-contain engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* CALENDARIO RÁPIDO HORIZONTAL */}
        <EditorialSection tone="ivory" containerClassName="py-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="editorial-meta text-[11px] uppercase text-[#C24600] inline-flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5 text-[#FF6100]" strokeWidth={1.6} aria-hidden="true" />
                Calendario rápido · Toca una fecha para ir al detalle
              </p>
              <span className="hidden sm:inline text-xs text-[#56554E]">
                {SHARED_EVENTS.length} eventos · {TASTING_MODALITIES.length} modalidades de cata
              </span>
            </div>

            <div
              role="region"
              aria-label="Navegador rápido de fechas en el calendario"
              className="flex md:grid md:grid-cols-4 gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
            >
              {SHARED_EVENTS.map((ev) => {
                const isSelected = selectedQuickId === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => handleQuickJump(ev.id)}
                    className={`snap-start shrink-0 min-w-[220px] md:min-w-0 text-left rounded-[14px] px-3.5 py-2.5 border transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'bg-[#0D3A52] text-white border-[#0D3A52] shadow-sm'
                        : 'bg-white text-[#20201D] border-[#DDD8CE] hover:border-[#C24600]'
                    }`}
                  >
                    <div
                      className={`w-12 h-11 rounded-[10px] flex flex-col items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-white/15 border-white/25 text-white'
                          : 'bg-[#FFF7F1] border-[#FF6100]/30 text-[#20201D]'
                      }`}
                    >
                      <span className="font-data text-sm font-semibold leading-none">
                        {ev.dateShortDay}
                      </span>
                      <span
                        className={`text-[9px] font-semibold uppercase mt-0.5 ${
                          isSelected ? 'text-[#C6D9E2]' : 'text-[#C24600]'
                        }`}
                      >
                        {ev.dateShortMonth}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-[10px] font-semibold uppercase truncate ${
                          isSelected ? 'text-[#FF8A42]' : 'text-[#C24600]'
                        }`}
                      >
                        {ev.organizerLabel}
                      </p>
                      <p className="editorial-subheading text-xs truncate mt-0.5">{ev.title}</p>
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleQuickJump('catas-a-la-medida', true)}
                className={`snap-start shrink-0 min-w-[220px] md:min-w-0 text-left rounded-[14px] px-3.5 py-2.5 border transition-all flex items-center gap-3 ${
                  selectedQuickId === 'catas-a-la-medida'
                    ? 'bg-[#0D3A52] text-white border-[#0D3A52] shadow-sm'
                    : 'bg-white text-[#20201D] border-[#DDD8CE] hover:border-[#C24600]'
                }`}
              >
                <div
                  className={`w-12 h-11 rounded-[10px] flex flex-col items-center justify-center shrink-0 border ${
                    selectedQuickId === 'catas-a-la-medida'
                      ? 'bg-white/15 border-white/25 text-white'
                      : 'bg-[#FFF1E8] border-[#F0D3C0] text-[#C24600]'
                  }`}
                >
                  <Gift className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  <span className="text-[8px] font-semibold uppercase mt-0.5">BAJO CITA</span>
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-[10px] font-semibold uppercase truncate ${
                      selectedQuickId === 'catas-a-la-medida' ? 'text-[#FF8A42]' : 'text-[#C24600]'
                    }`}
                  >
                    Gratitud Coffee
                  </p>
                  <p className="editorial-subheading text-xs truncate mt-0.5">
                    Catas (4 modalidades)
                  </p>
                </div>
              </button>
            </div>
          </div>
        </EditorialSection>

        {/* LISTADO DE EVENTOS Y RITUALES */}
        {showEventsSection && (
          <EditorialSection tone="paper" containerClassName="py-12 lg:py-16 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="editorial-subheading text-2xl text-[#20201D]">
                Eventos y encuentros programados
              </h2>
              <span className="text-xs font-semibold text-[#56554E]">
                {visibleEvents.length}{' '}
                {visibleEvents.length === 1 ? 'actividad listada' : 'actividades listadas'}
              </span>
            </div>

            <div className="space-y-6">
              {visibleEvents.map((ev, idx) => {
                const isComingSoon = ev.status === 'proximamente';
                const isExpanded = expandedId === ev.id;
                const isFocused = selectedQuickId === ev.id;

                return (
                  <article
                    key={ev.id}
                    id={`evento-${ev.id}`}
                    data-gsap-reveal
                    className={`rounded-[16px] border bg-white overflow-hidden grid lg:grid-cols-12 items-stretch transition-colors ${
                      isFocused
                        ? 'border-[#C24600] ring-1 ring-[#C24600]/20'
                        : 'border-[#DDD8CE]'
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
                        className="absolute inset-0 bg-gradient-to-t from-[#20201D]/85 via-[#20201D]/20 to-transparent"
                      />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FFD1B3]">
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
                          <RadiantSunMotif className="w-7 h-7 text-[#FF8A42]" />
                        ) : (
                          <CoffeeRitualSunMotif className="w-7 h-7 text-[#FFD1B3]" />
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-[#C24600]">
                            {ev.dateTimeLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D3A52] border-b border-[#0D3A52]/40 pb-0.5 hover:text-[#C24600] hover:border-[#C24600] transition-colors"
                          >
                            {isExpanded ? 'Ocultar condiciones' : 'Ver condiciones y detalles'}
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start justify-between gap-5">
                          <div className="space-y-1.5 flex-1">
                            <h3 className="editorial-subheading text-2xl sm:text-3xl text-[#20201D]">
                              {ev.title}
                            </h3>
                            <p className="text-xs font-medium text-[#56554E]">{ev.subtitle}</p>
                            <p className="editorial-body text-sm sm:text-base text-[#20201D]/85 pt-1">
                              {ev.description}
                            </p>
                          </div>
                          <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-[14px] bg-[#FAF7F2] border border-[#DDD8CE] p-2">
                            <Image
                              src={
                                ev.id === 'ritual-solsticio-invierno'
                                  ? ASSETS.editorial.almasSomaticaCuenco
                                  : ev.id === 'experiencia-arcano-2027'
                                    ? ASSETS.editorial.almasConstelacionesAstrolabio
                                    : ASSETS.editorial.catasBotanicalBranch
                              }
                              alt={`Ilustración grabada para ${ev.title}`}
                              fill
                              loading="eager"
                              sizes="128px"
                              className="object-contain p-1.5 engraving-knockout"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>

                        <dl className="pt-4 border-t border-[#DDD8CE] grid sm:grid-cols-2 gap-4">
                          <div className="flex items-start gap-2.5">
                            <UserCheck className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                            <div>
                              <dt className="text-[11px] font-semibold uppercase text-[#56554E]">Organiza</dt>
                              <dd className="text-xs font-medium text-[#20201D] mt-0.5">
                                {ev.organizerLabel}
                              </dd>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                            <div>
                              <dt className="text-[11px] font-semibold uppercase text-[#56554E]">Lugar</dt>
                              <dd className="text-xs font-medium text-[#20201D] mt-0.5">
                                {ev.venueLabel}
                              </dd>
                            </div>
                          </div>
                        </dl>

                        {isExpanded && (
                          <div className="p-5 rounded-[12px] bg-[#F8F7F2] border border-[#DDD8CE] space-y-2">
                            <p className="text-xs font-semibold text-[#20201D] flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-[#C24600]" strokeWidth={1.6} aria-hidden="true" />
                              Estado y condiciones anunciadas
                            </p>
                            <p className="editorial-body text-xs sm:text-sm text-[#56554E]">
                              {ev.yearStatus}
                            </p>
                            <p className="text-xs font-semibold text-[#20201D]">
                              {ev.priceLabel} · {ev.capacityLabel}
                            </p>
                            <p className="editorial-body text-xs text-[#56554E]">{ev.conditionsNote}</p>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-[#DDD8CE] flex flex-wrap items-center justify-between gap-4">
                        {isComingSoon ? (
                          <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#56554E] rounded-full border border-[#DDD8CE] bg-[#F8F7F2]">
                            Próximamente · Sin reservas ni venta activa
                          </span>
                        ) : (
                          <a
                            href={buildWhatsAppUrl(ev.whatsappContext)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                          >
                            <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                            {ev.ctaLabel}
                          </a>
                        )}

                        {ev.organizerBrand === 'almas' && (
                          <Link
                            href={ROUTES.almas.experiencias}
                            className="text-xs font-semibold text-[#856632] border-b border-[#856632]/50 pb-0.5 hover:text-[#20201D] transition-colors"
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
          </EditorialSection>
        )}

        {/* BLOQUE INTEGRADO: CATAS BAJO DEMANDA */}
        {showTastingsSection && (
          <EditorialSection
            id="bloque-catas-agenda"
            tone="white"
            borderBottom={false}
            containerClassName="py-14 lg:py-20"
          >
            <div className="mb-10">
              <CelestialDivider symbol="orbit" />
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-2xl">
                <SectionKicker>Catas privadas, regalos y grupos · Fecha acordada</SectionKicker>
                <EditorialHeadline
                  size="section"
                  before="Experiencias de cata"
                  accent="para agendar a la medida"
                  accentStyle="italic"
                  accentColorClass="text-[#0D3A52]"
                />
                <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                  A diferencia de los rituales con fecha colectiva, nuestras cuatro modalidades de
                  cata se coordinan según tu disponibilidad y número de participantes.
                </p>
              </div>
              <Link
                href={ROUTES.gratitud.catas}
                className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                Configurar tu cata
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TASTING_MODALITIES.map((mod) => {
                const tastingArt =
                  mod.id === 'personal'
                    ? ASSETS.editorial.heroSolarCoffeePhi
                    : mod.id === 'regalo'
                      ? ASSETS.editorial.catasBotanicalBranch
                      : mod.id === 'familia'
                        ? ASSETS.editorial.lineartAgendaTarot
                        : ASSETS.editorial.almasConstelacionesAstrolabio;

                return (
                  <div
                    key={mod.id}
                    data-gsap-reveal
                    className="rounded-[16px] border border-[#DDD8CE] bg-[#F8F7F2] overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative h-36 w-full bg-white border-b border-[#DDD8CE] p-3">
                      <Image
                        src={tastingArt}
                        alt={`Grabado editorial de cata ${mod.title}`}
                        fill
                        loading="eager"
                        sizes="280px"
                        className="object-contain p-2 engraving-knockout"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C24600]">
                          Modalidad de cata
                        </p>
                        <h3 className="editorial-subheading text-xl text-[#20201D]">{mod.title}</h3>
                        <p className="text-xs font-semibold text-[#0D3A52]">{mod.audience}</p>
                        <p className="editorial-body text-xs sm:text-sm text-[#56554E]">{mod.description}</p>
                      </div>
                      <div className="pt-3 border-t border-[#DDD8CE]">
                        <span className="text-[11px] text-[#56554E]">{mod.suggestedFormat}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </EditorialSection>
        )}
      </main>
    </GsapScrollScope>
  );
}
