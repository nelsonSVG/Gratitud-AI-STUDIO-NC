'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Info, MessageCircle, Users } from 'lucide-react';
import { TASTING_MODALITIES } from '@/lib/data/shared';
import { TastingModality } from '@/lib/types';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeRitualSunMotif } from '@/components/almas/SacredGeometry';
import { HolisticPlate, TastingModalityIllustration } from '@/components/shared/HolisticLineArt';

export function TastingsView() {
  const [selectedModality, setSelectedModality] = useState<TastingModality['id']>('personal');
  const [participants, setParticipants] = useState('2');
  const [notes, setNotes] = useState('');
  const [previewSummary, setPreviewSummary] = useState<string | null>(null);

  const activeModality =
    TASTING_MODALITIES.find((m) => m.id === selectedModality) ?? TASTING_MODALITIES[0];

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const count = Math.max(1, Number.parseInt(participants || '1', 10) || 1);
    setPreviewSummary(
      `Vista previa de consulta preparada (sin envío automático ni reserva confirmada): Modalidad ${activeModality.title} para ${count} ${count === 1 ? 'participante' : 'participantes'}.`
    );
  };

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F6F5F0] text-[#222220]">
        {/* HERO LUMINOSO DE CATAS Y REGALOS */}
        <section className="bg-white border-b border-dashed border-[#D6D1C7]">
          <div className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <HolisticPlate className="p-2 rounded-[10px]">
                  <CoffeeRitualSunMotif className="w-7 h-7 text-[#FF6100]" />
                </HolisticPlate>
                <p className="oryzo-label text-xs text-[#C24600]">
                  Experiencias sensoriales · Gratitud Coffee
                </p>
              </div>
              <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.4rem] text-[#222220] text-balance">
                Catas y regalos alrededor del café
              </h1>
              <p className="oryzo-body-lead text-base sm:text-xl text-[#5A5A56] max-w-2xl">
                Cuatro maneras de acercarse a nuestros granos colombianos. Elige una modalidad para
                explorar su enfoque y preparar una consulta directa, o revisa los eventos abiertos
                en nuestra agenda.
              </p>

              <div className="pt-1">
                <Link
                  href={ROUTES.gratitud.agenda}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs whitespace-nowrap"
                >
                  <CalendarDays className="w-4 h-4 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                  Ver calendario rápido y eventos
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#ECEAE2]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.gratitudCatasRegalo}
                    alt="Mesa de café con caja regalo kraft, taza de especialidad y granos tostados"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTOR DE 4 MODALIDADES + SIMULADOR CLARO */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-[18px] items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="oryzo-heading-sm text-2xl text-[#222220]">
                Explora las cuatro modalidades
              </h2>
              <div className="grid sm:grid-cols-2 gap-[18px]">
                {TASTING_MODALITIES.map((mod) => {
                  const isSelected = mod.id === selectedModality;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      data-gsap-reveal
                      onClick={() => {
                        setSelectedModality(mod.id);
                        setPreviewSummary(null);
                      }}
                      className={`text-left p-6 rounded-[12px] border transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#C24600] text-white border-[#FF6100] shadow-md'
                          : 'bg-white text-[#222220] border-dashed border-[#D6D1C7] hover:border-[#FF6100]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div
                            className={`rounded-[12px] p-2.5 border border-dashed ${
                              isSelected
                                ? 'bg-white/10 border-white/30'
                                : 'bg-[#FFF7F1] border-[#FF6100]/30'
                            }`}
                          >
                            <TastingModalityIllustration
                              modalityId={mod.id}
                              inverted={isSelected}
                              className="w-16 h-16"
                            />
                          </div>
                          <p
                            className={`oryzo-label text-[10px] pt-1 ${
                              isSelected ? 'text-[#FFE2CE]' : 'text-[#C24600]'
                            }`}
                          >
                            Modalidad
                          </p>
                        </div>

                        <h3 className="oryzo-heading-sm text-xl">{mod.title}</h3>
                        <p
                          className={`oryzo-label text-[11px] mt-1 ${
                            isSelected ? 'text-white/85' : 'text-[#5A5A56]'
                          }`}
                        >
                          {mod.audience}
                        </p>
                        <p
                          className={`oryzo-body text-xs sm:text-sm mt-3 ${
                            isSelected ? 'text-white/95' : 'text-[#5A5A56]'
                          }`}
                        >
                          {mod.description}
                        </p>
                      </div>
                      <p
                        className={`oryzo-legal text-[10px] mt-4 pt-3 border-t border-dashed ${
                          isSelected
                            ? 'border-white/25 text-white/85'
                            : 'border-[#D6D1C7] text-[#5A5A56]'
                        }`}
                      >
                        {mod.suggestedFormat}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulador demostrativo transparente */}
            <div className="lg:col-span-5 rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="oryzo-heading-sm text-2xl text-[#222220]">
                  Simulador de consulta de cata
                </h2>
                <p className="oryzo-label text-xs text-[#5A5A56] mt-2">
                  Modalidad seleccionada:{' '}
                  <span className="text-[#C24600]">{activeModality.title}</span>
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-[#FAF7F2] border border-dashed border-[#C24600]/40 flex items-start gap-3">
                <Info
                  className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="oryzo-body text-xs text-[#5A5A56]">
                  <span className="oryzo-label text-[11px] text-[#222220] mr-1.5">
                    Formulario demostrativo:
                  </span>
                  esta vista no envía datos a un servidor, no confirma disponibilidad, no reserva fecha
                  ni procesa pagos.
                </p>
              </div>

              <form onSubmit={handlePreviewSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="tasting-modality"
                    className="oryzo-label block text-[11px] text-[#5A5A56] mb-2"
                  >
                    Modalidad
                  </label>
                  <select
                    id="tasting-modality"
                    value={selectedModality}
                    onChange={(e) => setSelectedModality(e.target.value as TastingModality['id'])}
                    className="w-full rounded-none bg-white border-0 border-b border-[#D6D1C7] py-2.5 text-sm text-[#222220] focus:outline-none focus:border-[#34483C]"
                  >
                    {TASTING_MODALITIES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.title} — {m.audience}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="tasting-participants"
                    className="oryzo-label block text-[11px] text-[#5A5A56] mb-2"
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
                      className="w-full rounded-none bg-transparent border-0 border-b border-[#D6D1C7] py-2.5 pr-9 text-sm font-data text-[#222220] focus:outline-none focus:border-[#34483C]"
                    />
                    <Users
                      className="w-4 h-4 text-[#5A5A56] absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="tasting-notes"
                    className="oryzo-label block text-[11px] text-[#5A5A56] mb-2"
                  >
                    Preferencias o contexto (opcional)
                  </label>
                  <textarea
                    id="tasting-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. interés en métodos filtrados, regalo de aniversario o evento de equipo..."
                    className="w-full rounded-none bg-transparent border-0 border-b border-[#D6D1C7] py-2 text-sm text-[#222220] placeholder:text-[#5A5A56]/60 focus:outline-none focus:border-[#34483C]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="oryzo-ghost-btn flex-1 px-4 py-3 text-xs text-center"
                  >
                    Preparar resumen local
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Gratitud Coffee, quiero consultar sobre una cata modalidad ${activeModality.title} para ${participants || '1'} participantes.${notes ? ` Contexto: ${notes}` : ''}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oryzo-pill-cta flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    Consultar por WhatsApp
                  </a>
                </div>
              </form>

              {previewSummary && (
                <div className="p-4 rounded-[12px] bg-[#F6F5F0] border border-dashed border-[#34483C]/40 oryzo-body text-xs text-[#222220]">
                  {previewSummary}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
