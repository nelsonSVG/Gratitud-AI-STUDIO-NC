'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarClock, ChevronDown, ChevronUp, GraduationCap, MessageCircle, Video } from 'lucide-react';
import { MAGIA_I_TRAINING } from '@/lib/data/shared';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { LunarCycleMotif, RadiantSunMotif, SacredCircleMotif } from './SacredGeometry';

export function MagiaTrainingView() {
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const moduleDetails = MAGIA_I_TRAINING.moduleDetails ?? [];
  const classMoments = MAGIA_I_TRAINING.classMoments ?? [];
  const courseFaqs = MAGIA_I_TRAINING.courseFaqs ?? [];

  return (
    <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
      {/* 1. HERO EDITORIAL DE MAGIA I DENTRO DE ALMAS EN GRATITUD (Guiado por almasengratitud.com) */}
      <section className="border-b border-[#29251F]/12 bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <RadiantSunMotif className="w-6 h-6 text-[#856632]" />
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#856632]">
                Almas en Gratitud · Formación en vivo
              </p>
            </div>
            <h1 className="font-almas-display text-4xl sm:text-5xl font-semibold leading-[1.06] text-[#232322] text-balance">
              Curso de {MAGIA_I_TRAINING.title}: Fundamentos de la práctica mágica
            </h1>
            <p className="text-base text-[#444444] leading-relaxed">
              {MAGIA_I_TRAINING.summary}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={buildWhatsAppUrl(MAGIA_I_TRAINING.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                {MAGIA_I_TRAINING.ctaLabel}
              </a>
              <Link
                href={ROUTES.almas.felipe}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#29251F] bg-white border border-[#29251F]/18 hover:bg-[#F0EBE1] rounded-lg transition-colors"
              >
                Conocer al docente
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#29251F]/12 bg-[#29251F]">
              <Image
                src={ASSETS.generated.almasMagiaCirculo}
                alt="Mesa editorial de estudio simbólico para el curso Magia I de Almas en Gratitud"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Cinta operativa de 4 columnas */}
        <div className="border-t border-[#29251F]/10 bg-white">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            <div className="flex items-start gap-2.5">
              <Video className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[#5A5A56] uppercase tracking-wider text-[11px]">Modalidad</p>
                <p className="font-semibold text-[#29251F] mt-0.5">{MAGIA_I_TRAINING.format}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CalendarClock className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[#5A5A56] uppercase tracking-wider text-[11px]">Próxima cohorte</p>
                <p className="font-semibold text-[#29251F] mt-0.5">{MAGIA_I_TRAINING.nextDateStatus}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[#5A5A56] uppercase tracking-wider text-[11px]">Inscripción</p>
                <p className="font-semibold text-[#29251F] mt-0.5">{MAGIA_I_TRAINING.destinationStatus}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <SacredCircleMotif className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#5A5A56] uppercase tracking-wider text-[11px]">Docente</p>
                <p className="font-semibold text-[#29251F] mt-0.5">{FELIPE_PROFILE.name}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORADOR DE LOS 8 MÓDULOS */}
      <section className="py-14 sm:py-16 border-b border-[#29251F]/12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <LunarCycleMotif className="w-32 h-8 text-[#856632] mx-auto" />
            <h2 className="font-almas-display text-3xl sm:text-4xl font-semibold text-[#29251F] text-balance">
              Ocho encuentros para comenzar tu práctica
            </h2>
            <p className="text-sm text-[#444444] leading-relaxed">
              Explora los ocho módulos del programa introductorio. Esta ficha presenta la estructura
              temática sin habilitar checkout ni matrícula automática mientras se confirma la nueva fecha.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {moduleDetails.map((mod, idx) => {
              const isSelected = activeModuleIndex === idx;
              return (
                <button
                  key={mod.number}
                  type="button"
                  onClick={() => setActiveModuleIndex(idx)}
                  className={`text-left rounded-xl p-5 border transition-colors flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'bg-[#29251F] text-[#FAF7F2] border-[#29251F]'
                      : 'bg-white text-[#29251F] border-[#29251F]/12 hover:border-[#856632]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isSelected ? 'text-[#C6A56D]' : 'text-[#856632]'
                      }`}
                    >
                      {mod.number}
                    </p>
                    <h3 className="font-almas-display text-lg font-semibold leading-snug">
                      {mod.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-[#DDD5C7]' : 'text-[#444444]'
                      }`}
                    >
                      {mod.summary}
                    </p>
                  </div>
                  <p
                    className={`text-[11px] pt-2 border-t ${
                      isSelected
                        ? 'border-white/15 text-[#C6A56D]'
                        : 'border-[#29251F]/10 text-[#5A5A56]'
                    }`}
                  >
                    {mod.focus}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ESTRUCTURA TEÓRICO-PRÁCTICA EN VIVO */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#29251F]/12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#856632]">
              Metodología en vivo por Zoom
            </p>
            <h2 className="font-almas-display text-2xl sm:text-3xl font-semibold text-[#29251F]">
              Cuatro momentos en cada encuentro
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {classMoments.map((moment) => (
              <div
                key={moment.step}
                className="rounded-xl bg-[#FAF7F2] border border-[#29251F]/10 p-6 space-y-2"
              >
                <span className="font-data text-sm font-semibold text-[#C24600]">
                  {moment.step}
                </span>
                <h3 className="font-almas-display text-xl font-semibold text-[#29251F]">
                  {moment.title}
                </h3>
                <p className="text-xs text-[#444444] leading-relaxed">{moment.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PREGUNTAS FRECUENTES + PUENTE AL ARCANO 2027 */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-almas-display text-2xl sm:text-3xl font-semibold text-[#29251F]">
              Dudas sobre el curso y su estado actual
            </h2>
            <div className="divide-y divide-[#29251F]/12 bg-white rounded-2xl border border-[#29251F]/12 px-6">
              {courseFaqs.map((faq, idx) => {
                const open = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(open ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#29251F]"
                    >
                      <span>{faq.question}</span>
                      {open ? (
                        <ChevronUp className="w-4 h-4 text-[#856632] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#856632] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      )}
                    </button>
                    {open && (
                      <p className="mt-2.5 text-sm text-[#444444] leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-[#5A5A56] leading-relaxed">
              {FELIPE_PROFILE.credential}. {FELIPE_PROFILE.disclaimer}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#29251F] text-[#FAF7F2] rounded-2xl p-8 space-y-5">
            <SacredCircleMotif className="w-10 h-10 text-[#C6A56D]" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A56D]">
              Experiencia complementaria
            </p>
            <h3 className="font-almas-display text-2xl font-semibold">
              Renueva tu energía para este 2027
            </h3>
            <p className="text-sm text-[#DDD5C7] leading-relaxed">
              Además de la formación en vivo, puedes explorar las sesiones individuales de
              acompañamiento, tarot evolutivo y limpiezas energéticas de Almas en Gratitud.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={ROUTES.almas.experiencias}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#29251F] bg-[#C6A56D] hover:bg-[#D8BA86] rounded-lg transition-colors"
              >
                Ver experiencia 2027
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(MAGIA_I_TRAINING.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] border border-white/20 hover:bg-white/10 rounded-lg transition-colors"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
