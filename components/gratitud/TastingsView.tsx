'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Info, MessageCircle, Users } from 'lucide-react';
import { TASTING_MODALITIES } from '@/lib/data/shared';
import { TastingModality } from '@/lib/types';
import { ASSETS, buildWhatsAppUrl } from '@/lib/links';
import { CoffeeRitualSunMotif } from '@/components/almas/SacredGeometry';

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
    <main className="flex-1 bg-[#F6F5F0] text-[#2C2C2A]">
      <section className="border-b border-[#444444]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <CoffeeRitualSunMotif className="w-6 h-6 text-[#C24600]" />
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
                Experiencias sensoriales · Gratitud Coffee
              </p>
            </div>
            <h1 className="font-gratitud-display text-3xl sm:text-4xl font-bold text-[#222220] text-balance">
              Catas y regalos alrededor del café
            </h1>
            <p className="text-base text-[#444444] leading-relaxed">
              Cuatro maneras de acercarse a nuestros granos colombianos. Elige una modalidad para
              explorar su enfoque y preparar una consulta directa.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#444444]/12 bg-[#ECEAE2]">
              <Image
                src={ASSETS.generated.gratitudCatasRegalo}
                alt="Mesa de café con caja regalo kraft, taza de especialidad y granos tostados"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Selector de 4 modalidades */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-gratitud-display text-xl font-bold text-[#222220]">
              Explora las cuatro modalidades
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {TASTING_MODALITIES.map((mod) => {
                const isSelected = mod.id === selectedModality;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setSelectedModality(mod.id);
                      setPreviewSummary(null);
                    }}
                    className={`text-left p-5 rounded-xl border transition-colors ${
                      isSelected
                        ? 'bg-[#34483C] text-[#F6F5F0] border-[#34483C]'
                        : 'bg-white text-[#222220] border-[#444444]/15 hover:border-[#C24600]'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isSelected ? 'text-[#FFB07A]' : 'text-[#C24600]'
                      }`}
                    >
                      Modalidad
                    </p>
                    <h3 className="font-gratitud-display text-lg font-bold mt-1">{mod.title}</h3>
                    <p
                      className={`text-xs mt-1 font-medium ${
                        isSelected ? 'text-[#E4EAE6]' : 'text-[#5A5A56]'
                      }`}
                    >
                      {mod.audience}
                    </p>
                    <p
                      className={`text-xs mt-3 leading-relaxed ${
                        isSelected ? 'text-[#F6F5F0]/90' : 'text-[#444444]'
                      }`}
                    >
                      {mod.description}
                    </p>
                    <p
                      className={`text-[11px] mt-3 pt-2 border-t ${
                        isSelected
                          ? 'border-white/15 text-[#E4EAE6]'
                          : 'border-[#444444]/10 text-[#5A5A56]'
                      }`}
                    >
                      {mod.suggestedFormat}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Formulario demostrativo transparente */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#444444]/12 p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-gratitud-display text-xl font-bold text-[#222220]">
                Simulador de consulta de cata
              </h2>
              <p className="text-xs text-[#5A5A56] mt-1">
                Modalidad seleccionada: <strong className="text-[#222220]">{activeModality.title}</strong>
              </p>
            </div>

            {/* Aviso explícito ANTES de enviar */}
            <div className="p-3.5 rounded-xl bg-[#FFF1E8] border border-[#C24600]/25 text-xs text-[#7D2C00] flex items-start gap-2.5">
              <Info className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Formulario demostrativo:</strong> esta vista no envía datos a un servidor,
                no confirma disponibilidad, no reserva fecha ni procesa pagos.
              </p>
            </div>

            <form onSubmit={handlePreviewSubmit} className="space-y-4">
              <div>
                <label htmlFor="tasting-modality" className="block text-xs font-semibold text-[#444444] mb-1.5">
                  Modalidad
                </label>
                <select
                  id="tasting-modality"
                  value={selectedModality}
                  onChange={(e) => setSelectedModality(e.target.value as TastingModality['id'])}
                  className="w-full px-3 py-2.5 text-sm bg-[#F6F5F0] border border-[#444444]/20 rounded-lg"
                >
                  {TASTING_MODALITIES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title} — {m.audience}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="tasting-participants" className="block text-xs font-semibold text-[#444444] mb-1.5">
                  Número estimado de participantes
                </label>
                <div className="relative">
                  <Users
                    className="w-4 h-4 text-[#5A5A56] absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <input
                    id="tasting-participants"
                    type="number"
                    min={1}
                    max={60}
                    value={participants}
                    onChange={(e) => setParticipants(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm font-data bg-[#F6F5F0] border border-[#444444]/20 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tasting-notes" className="block text-xs font-semibold text-[#444444] mb-1.5">
                  Preferencias o contexto (opcional)
                </label>
                <textarea
                  id="tasting-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. interés en métodos filtrados, regalo de aniversario o evento de equipo..."
                  className="w-full px-3 py-2.5 text-sm bg-[#F6F5F0] border border-[#444444]/20 rounded-lg"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-[#222220] bg-[#ECEAE2] hover:bg-[#E0DDD3] rounded-lg transition-colors"
                >
                  Preparar resumen local
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hola Gratitud Coffee, quiero consultar sobre una cata modalidad ${activeModality.title} para ${participants || '1'} participantes.${notes ? ` Contexto: ${notes}` : ''}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#34483C] hover:bg-[#27372D] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Consultar por WhatsApp
                </a>
              </div>
            </form>

            {previewSummary && (
              <div className="p-3.5 rounded-xl bg-[#F6F5F0] border border-[#444444]/15 text-xs text-[#222220]">
                {previewSummary}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
