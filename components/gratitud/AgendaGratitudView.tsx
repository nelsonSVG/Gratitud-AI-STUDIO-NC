'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ChevronDown, ChevronUp, MapPin, MessageCircle, UserCheck } from 'lucide-react';
import { SHARED_EVENTS } from '@/lib/data/shared';
import { ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { CoffeeRitualSunMotif, RadiantSunMotif } from '@/components/almas/SacredGeometry';

type AgendaFilter = 'all' | 'almas' | 'por_confirmar' | 'proximamente';

export function AgendaGratitudView() {
  const [filter, setFilter] = useState<AgendaFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>('ritual-solsticio-invierno');

  const visibleEvents = SHARED_EVENTS.filter((ev) => {
    if (filter === 'almas') return ev.organizerBrand === 'almas';
    if (filter === 'por_confirmar') return ev.status === 'por_confirmar';
    if (filter === 'proximamente') return ev.status === 'proximamente';
    return true;
  });

  return (
    <main className="flex-1 bg-[#F6F5F0] text-[#2C2C2A]">
      <section className="border-b border-[#444444]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <CoffeeRitualSunMotif className="w-6 h-6 text-[#C24600]" />
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
                Agenda del espacio · Gratitud Coffee
              </p>
            </div>
            <h1 className="font-gratitud-display text-3xl sm:text-4xl font-bold text-[#222220] text-balance">
              Encuentros, rituales y próximos ciclos
            </h1>
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed">
              Consulta qué actividades se proyectan en el espacio, quién organiza cada encuentro y
              sus condiciones anunciadas antes de confirmar fecha o sede definitiva.
            </p>
          </div>

          {/* Filtros interactivos de usabilidad */}
          <div
            role="tablist"
            aria-label="Filtrar actividades de la agenda"
            className="flex flex-wrap items-center gap-1.5 bg-[#F6F5F0] p-1 rounded-lg border border-[#444444]/12 shrink-0"
          >
            {(
              [
                { id: 'all', label: `Todas (${SHARED_EVENTS.length})` },
                { id: 'almas', label: 'Organiza Almas' },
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
                    ? 'bg-[#34483C] text-white'
                    : 'text-[#444444] hover:text-[#222220]'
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
                className="bg-white rounded-2xl border border-[#444444]/12 overflow-hidden grid lg:grid-cols-12 items-stretch"
              >
                {/* Columna visual con fecha ancla */}
                <div className="lg:col-span-4 relative min-h-[220px] bg-[#ECEAE2]">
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
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FFB07A]">
                        {isComingSoon ? 'Próximamente' : 'Por confirmar'}
                      </p>
                      <p className="font-data text-2xl font-bold leading-none mt-1">
                        {ev.dateShortDay} <span className="text-sm font-normal">{ev.dateShortMonth}</span>
                      </p>
                    </div>
                    {ev.organizerBrand === 'almas' ? (
                      <RadiantSunMotif className="w-7 h-7 text-[#C6A56D]" />
                    ) : (
                      <CoffeeRitualSunMotif className="w-7 h-7 text-[#FFB07A]" />
                    )}
                  </div>
                </div>

                {/* Cuerpo informativo limpio y escaneable */}
                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#C24600]">{ev.dateTimeLabel}</span>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#34483C] hover:underline"
                      >
                        {isExpanded ? 'Ocultar condiciones' : 'Ver condiciones y detalles'}
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <h2 className="font-gratitud-display text-2xl font-bold text-[#222220]">
                      {ev.title}
                    </h2>
                    <p className="text-sm font-medium text-[#5A5A56]">{ev.subtitle}</p>
                    <p className="text-sm text-[#444444] leading-relaxed">{ev.description}</p>

                    {/* Distinción explícita Organiza vs Lugar */}
                    <dl className="pt-3 border-t border-[#444444]/10 grid sm:grid-cols-2 gap-4 text-xs">
                      <div className="flex items-start gap-2">
                        <UserCheck className="w-4 h-4 text-[#34483C] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                        <div>
                          <dt className="text-[#5A5A56]">Organiza</dt>
                          <dd className="font-semibold text-[#222220]">{ev.organizerLabel}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#34483C] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                        <div>
                          <dt className="text-[#5A5A56]">Lugar</dt>
                          <dd className="font-semibold text-[#222220]">{ev.venueLabel}</dd>
                        </div>
                      </div>
                    </dl>

                    {isExpanded && (
                      <div className="p-4 rounded-xl bg-[#F6F5F0] border border-[#444444]/10 text-xs space-y-1.5 text-[#444444]">
                        <p className="font-semibold text-[#222220] flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                          Estado y condiciones anunciadas
                        </p>
                        <p>{ev.yearStatus}</p>
                        <p className="font-semibold text-[#222220]">
                          {ev.priceLabel} · {ev.capacityLabel}
                        </p>
                        <p className="text-[#5A5A56] leading-relaxed">{ev.conditionsNote}</p>
                      </div>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="pt-3 border-t border-[#444444]/10 flex flex-wrap items-center justify-between gap-3">
                    {isComingSoon ? (
                      <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#444444] bg-[#ECEAE2] rounded-lg">
                        Próximamente · Sin reservas ni venta activa
                      </span>
                    ) : (
                      <a
                        href={buildWhatsAppUrl(ev.whatsappContext)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        {ev.ctaLabel}
                      </a>
                    )}

                    {ev.organizerBrand === 'almas' && (
                      <Link
                        href={ROUTES.almas.experiencias}
                        className="text-xs font-semibold text-[#856632] hover:underline"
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
    </main>
  );
}
