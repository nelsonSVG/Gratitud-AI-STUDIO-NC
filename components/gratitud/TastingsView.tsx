'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Info, MessageCircle, Users } from 'lucide-react';
import { TASTING_MODALITIES } from '@/lib/data/shared';
import { TastingModality } from '@/lib/types';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

const MODALITY_ENGRAVING: Record<TastingModality['id'], string> = {
  personal: ASSETS.editorial.heroSolarCoffeePhi,
  regalo: ASSETS.editorial.catasBotanicalBranch,
  familia: ASSETS.editorial.lineartAgendaTarot,
  empresa: ASSETS.editorial.almasConstelacionesAstrolabio,
};

export function TastingsView() {
  const [selectedModality, setSelectedModality] = useState<TastingModality['id']>('personal');
  const [participants, setParticipants] = useState('2');
  const [notes, setNotes] = useState('');

  const activeModality =
    TASTING_MODALITIES.find((m) => m.id === selectedModality) ?? TASTING_MODALITIES[0];

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        {/* HERO DE CATAS Y REGALOS */}
        <EditorialSection tone="paper" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionKicker>Experiencias sensoriales · Gratitud Coffee</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Catas para despertar"
                accent="el paladar y la escucha"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E] max-w-xl">
                Cuatro maneras de acercarse a nuestros microlotes colombianos: sesiones personales,
                bonos de regalo, encuentros familiares y experiencias para equipos.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.gratitud.agenda}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                >
                  <CalendarDays className="w-4 h-4 text-[#C24600]" strokeWidth={1.6} aria-hidden="true" />
                  Ver calendario rápido y eventos
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative pb-10 sm:pb-12">
                <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden border border-[#DDD8CE] bg-[#EFECE3]">
                  <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                    <Image
                      src={ASSETS.editorial.photoCatasPour}
                      alt="Vertido artesanal de café de especialidad sobre dripper Origami en barra cálida"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 620px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-2 sm:right-4 w-48 sm:w-56 rounded-[16px] bg-white border border-[#DDD8CE] p-3 shadow-lg">
                  <VisualArtwork name="coffeeBranch" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* SELECTOR DE 4 MODALIDADES + FORMULARIO DE SOLICITUD */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-12 lg:py-20">
          <div className="mb-10 space-y-4">
            <CelestialDivider symbol="sun-moon" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <SectionKicker>Elige un formato</SectionKicker>
                <EditorialHeadline
                  size="section"
                  before="Cuatro modalidades"
                  accent="de encuentro"
                  accentStyle="italic"
                  accentColorClass="text-[#0D3A52]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {TASTING_MODALITIES.map((mod) => {
                  const isSelected = mod.id === selectedModality;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      data-gsap-reveal
                      onClick={() => setSelectedModality(mod.id)}
                      className={`text-left rounded-[16px] border overflow-hidden transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#0D3A52] text-[#F8F7F2] border-[#0D3A52] shadow-sm'
                          : 'bg-[#F8F7F2] text-[#20201D] border-[#DDD8CE] hover:border-[#C24600]'
                      }`}
                    >
                      <div className="relative h-40 w-full bg-white flex items-center justify-center p-4 border-b border-[#DDD8CE]">
                        <Image
                          src={MODALITY_ENGRAVING[mod.id]}
                          alt={`Ilustración grabada para modalidad de cata ${mod.title}`}
                          fill
                          loading="eager"
                          sizes="300px"
                          className="object-contain p-3 engraving-knockout"
                          referrerPolicy="no-referrer"
                        />
                        <span
                          className={`absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-[0.06em] ${
                            isSelected ? 'text-[#0D3A52]' : 'text-[#C24600]'
                          }`}
                        >
                          Modalidad
                        </span>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="editorial-subheading text-xl">{mod.title}</h3>
                          <p
                            className={`text-xs font-medium mt-1 ${
                              isSelected ? 'text-[#C6D9E2]' : 'text-[#56554E]'
                            }`}
                          >
                            {mod.audience}
                          </p>
                          <p
                            className={`editorial-body text-sm mt-3 ${
                              isSelected ? 'text-[#DFEAEE]' : 'text-[#56554E]'
                            }`}
                          >
                            {mod.description}
                          </p>
                        </div>
                        <p
                          className={`text-xs mt-4 pt-3 border-t ${
                            isSelected
                              ? 'border-white/20 text-[#C6D9E2]'
                              : 'border-[#DDD8CE] text-[#56554E]'
                          }`}
                        >
                          {mod.suggestedFormat}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Solicitud por WhatsApp */}
            <div className="lg:col-span-5 rounded-[16px] border border-[#DDD8CE] bg-[#F8F7F2] p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
              <div>
                <SectionKicker>Coordinación directa</SectionKicker>
                <h2 className="editorial-subheading text-2xl text-[#20201D] mt-1">
                  Solicita tu cata con Felipe
                </h2>
                <p className="text-xs font-semibold text-[#56554E] mt-2">
                  Modalidad elegida:{' '}
                  <span className="text-[#C24600]">{activeModality.title}</span>
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-white border border-[#DDD8CE] flex items-start gap-3">
                <Info className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                <p className="editorial-body text-xs text-[#56554E]">
                  Indica el enfoque y número de asistentes. Confirmaremos fechas disponibles, método
                  de preparación y valor directamente por WhatsApp.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="tasting-modality"
                    className="editorial-meta block text-xs uppercase text-[#56554E] mb-2"
                  >
                    Modalidad
                  </label>
                  <select
                    id="tasting-modality"
                    value={selectedModality}
                    onChange={(e) => setSelectedModality(e.target.value as TastingModality['id'])}
                    className="w-full rounded-[10px] bg-white border border-[#DDD8CE] px-3.5 py-2.5 text-sm text-[#20201D] focus:outline-none focus:border-[#C24600]"
                  >
                    {TASTING_MODALITIES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.title} · {m.audience}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="tasting-participants"
                    className="editorial-meta block text-xs uppercase text-[#56554E] mb-2"
                  >
                    Número estimado de participantes
                  </label>
                  <div className="relative">
                    <input
                      id="tasting-participants"
                      type="number"
                      min={1}
                      max={60}
                      value={participants}
                      onChange={(e) => setParticipants(e.target.value)}
                      className="w-full rounded-[10px] bg-white border border-[#DDD8CE] px-3.5 py-2.5 pr-10 text-sm font-data text-[#20201D] focus:outline-none focus:border-[#C24600]"
                    />
                    <Users
                      className="w-4 h-4 text-[#56554E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="tasting-notes"
                    className="editorial-meta block text-xs uppercase text-[#56554E] mb-2"
                  >
                    Preferencias o contexto (opcional)
                  </label>
                  <textarea
                    id="tasting-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. interés en métodos filtrados, bono de regalo o jornada de equipo..."
                    className="w-full rounded-[10px] bg-white border border-[#DDD8CE] p-3 text-sm text-[#20201D] placeholder:text-[#56554E]/60 focus:outline-none focus:border-[#C24600]"
                  />
                </div>

                <div className="pt-1">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Felipe, quiero consultar sobre una cata modalidad ${activeModality.title} para ${participants || '1'} participantes.${notes ? ` Contexto: ${notes}` : ''}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oryzo-pill-cta w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    Consultar por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
