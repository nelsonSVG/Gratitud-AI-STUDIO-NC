'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ChevronDown, ChevronUp, MapPin, MessageCircle, UserCheck } from 'lucide-react';
import { SHARED_EVENTS } from '@/lib/data/shared';
import { ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { CoffeeRitualSunMotif, LunarCycleMotif, RadiantSunMotif } from './SacredGeometry';

type ExperienceFilter = 'all' | 'por_confirmar' | 'proximamente';

export function AlmasExperiencesView() {
  const [filter, setFilter] = useState<ExperienceFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>('ritual-solsticio-invierno');

  const visibleEvents = SHARED_EVENTS.filter((ev) => {
    if (filter === 'por_confirmar') return ev.status === 'por_confirmar';
    if (filter === 'proximamente') return ev.status === 'proximamente';
    return true;
  });

  return (
    <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
      <section className="bg-[#29251F] text-[#FAF7F2] border-b border-white/10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <LunarCycleMotif className="w-32 h-8 text-[#C6A56D] mb-4" />
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C6A56D] mb-2">
              Experiencias y agenda · Almas en Gratitud
            </p>
            <h1 className="font-almas-display text-3xl sm:text-4xl font-semibold text-balance">
              Rituales, encuentros y ciclos de renovación
            </h1>
            <p className="text-sm sm:text-base text-[#DDD5C7] mt-3 leading-relaxed">
              Cada actividad distingue explícitamente qué marca organiza y el lugar previsto. No se
              venden entradas en línea ni se muestran contadores de cupos restantes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar experiencias"
            className="flex flex-wrap items-center gap-1.5 bg-[#342F28] p-1 rounded-lg border border-white/15 shrink-0"
          >
            {(
              [
                { id: 'all', label: `Todas (${SHARED_EVENTS.length})` },
                { id: 'por_confirmar', label: 'Por confirmar' },
                { id: 'proximamente', label: 'Próximamente' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#C6A56D] text-[#29251F]'
                    : 'text-[#DDD5C7] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-6">
          {visibleEvents.map((ev, idx) => {
            const isComingSoon = ev.status === 'proximamente';
            const isExpanded = expandedId === ev.id;

            return (
              <article
                key={ev.id}
                className="bg-white rounded-2xl border border-[#29251F]/12 overflow-hidden grid lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-4 relative min-h-[220px] bg-[#29251F]">
                  {ev.imagePath && (
                    <Image
                      src={ev.imagePath}
                      alt={ev.title}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#29251F]/80 via-[#29251F]/20 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF7F2]">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C6A56D]">
                        {isComingSoon ? 'Próximamente' : 'Por confirmar'}
                      </p>
                      <p className="font-data text-2xl font-bold leading-none mt-1">
                        {ev.dateShortDay} <span className="text-sm font-normal">{ev.dateShortMonth}</span>
                      </p>
                    </div>
                    {ev.organizerBrand === 'almas' ? (
                      <RadiantSunMotif className="w-7 h-7 text-[#C6A56D]" />
                    ) : (
                      <CoffeeRitualSunMotif className="w-7 h-7 text-[#C6A56D]" />
                    )}
                  </div>
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#856632]">{ev.dateTimeLabel}</span>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#29251F] hover:text-[#856632]"
                      >
                        {isExpanded ? 'Ocultar condiciones' : 'Ver condiciones y detalles'}
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <h2 className="font-almas-display text-2xl sm:text-3xl font-semibold text-[#29251F]">
                      {ev.title}
                    </h2>
                    <p className="text-sm font-medium text-[#5A5A56]">{ev.subtitle}</p>
                    <p className="text-sm text-[#444444] leading-relaxed">{ev.description}</p>

                    <dl className="pt-4 border-t border-[#29251F]/10 grid sm:grid-cols-2 gap-4 text-xs">
                      <div className="flex items-start gap-2">
                        <UserCheck className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                        <div>
                          <dt className="text-[#5A5A56]">Organiza</dt>
                          <dd className="font-semibold text-[#29251F]">{ev.organizerLabel}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                        <div>
                          <dt className="text-[#5A5A56]">Lugar</dt>
                          <dd className="font-semibold text-[#29251F]">{ev.venueLabel}</dd>
                        </div>
                      </div>
                    </dl>

                    {isExpanded && (
                      <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#29251F]/12 text-xs space-y-1.5 text-[#444444]">
                        <p className="font-semibold text-[#29251F] flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#856632]" strokeWidth={1.5} aria-hidden="true" />
                          Detalles anunciados y alcance
                        </p>
                        <p>{ev.yearStatus}</p>
                        <p className="font-semibold text-[#29251F]">
                          {ev.priceLabel} · {ev.capacityLabel}
                        </p>
                        <p className="text-[#5A5A56] leading-relaxed">{ev.conditionsNote}</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#29251F]/10 flex flex-wrap items-center justify-between gap-3">
                    {isComingSoon ? (
                      <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#444444] bg-[#ECE6DB] rounded-lg">
                        Próximamente · Propuesta en preparación
                      </span>
                    ) : (
                      <a
                        href={buildWhatsAppUrl(ev.whatsappContext)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] bg-[#29251F] hover:bg-[#3A352D] rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                        {ev.ctaLabel}
                      </a>
                    )}
                    <Link
                      href={ROUTES.gratitud.espacio}
                      className="text-xs font-semibold text-[#34483C] hover:underline"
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
  );
}
