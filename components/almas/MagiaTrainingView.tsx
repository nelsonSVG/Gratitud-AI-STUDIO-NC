'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarClock, ChevronDown, ChevronUp, GraduationCap, MessageCircle, Video } from 'lucide-react';
import { MAGIA_I_TRAINING } from '@/lib/data/shared';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { LunarCycleMotif, RadiantSunMotif, SacredCircleMotif } from './SacredGeometry';
import {
  AstrolabeCycle2027Art,
  HolisticPlate,
  MagiaAlchemyArt,
} from '@/components/shared/HolisticLineArt';

export function MagiaTrainingView() {
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const moduleDetails = MAGIA_I_TRAINING.moduleDetails ?? [];
  const classMoments = MAGIA_I_TRAINING.classMoments ?? [];
  const courseFaqs = MAGIA_I_TRAINING.courseFaqs ?? [];

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
        {/* 1. HERO LUMINOSO DE MAGIA I DENTRO DE ALMAS EN GRATITUD */}
        <section className="bg-white border-b border-dashed border-[#D6D1C7]">
          <div className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-16 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <HolisticPlate tone="ivory" className="p-2.5 rounded-[10px]">
                  <MagiaAlchemyArt className="w-12 h-12" />
                </HolisticPlate>
                <div>
                  <RadiantSunMotif className="w-5 h-5 text-[#FF6100] mb-1" />
                  <p className="oryzo-label text-xs text-[#C24600]">
                    Almas en Gratitud · Formación en vivo
                  </p>
                </div>
              </div>
              <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.4rem] text-[#29251F] text-balance">
                Curso de {MAGIA_I_TRAINING.title}: Fundamentos de la práctica mágica
              </h1>
              <p className="oryzo-body-lead text-base sm:text-xl text-[#5A5A56]">
                {MAGIA_I_TRAINING.summary}
              </p>
              <div className="flex flex-wrap items-center gap-[18px] pt-2">
                <a
                  href={buildWhatsAppUrl(MAGIA_I_TRAINING.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-xs whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                  {MAGIA_I_TRAINING.ctaLabel}
                </a>
                <Link
                  href={ROUTES.almas.felipe}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs whitespace-nowrap"
                >
                  Conocer al docente
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#ECEAE2]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.almasMagiaCirculo}
                    alt="Mesa editorial de estudio simbólico para el curso Magia I de Almas en Gratitud"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-dashed border-[#D6D1C7] bg-[#FAF7F2]">
            <div className="w-full px-5 sm:px-8 lg:px-12 py-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
              <div className="flex items-start gap-3">
                <Video className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="oryzo-label text-[10px] text-[#5A5A56]">Modalidad</p>
                  <p className="oryzo-label text-xs text-[#29251F] mt-1">{MAGIA_I_TRAINING.format}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CalendarClock className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="oryzo-label text-[10px] text-[#5A5A56]">Próxima cohorte</p>
                  <p className="oryzo-label text-xs text-[#29251F] mt-1">
                    {MAGIA_I_TRAINING.nextDateStatus}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="oryzo-label text-[10px] text-[#5A5A56]">Inscripción</p>
                  <p className="oryzo-label text-xs text-[#29251F] mt-1">
                    {MAGIA_I_TRAINING.destinationStatus}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <SacredCircleMotif className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" />
                <div>
                  <p className="oryzo-label text-[10px] text-[#5A5A56]">Docente</p>
                  <p className="oryzo-label text-xs text-[#29251F] mt-1">{FELIPE_PROFILE.name}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. EXPLORADOR DE LOS 8 MÓDULOS */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 border-b border-dashed border-[#D6D1C7] bg-[#FAF7F2]">
          <div data-gsap-reveal className="max-w-3xl mb-10 space-y-3">
            <LunarCycleMotif className="w-32 h-8 text-[#856632]" />
            <h2 className="oryzo-heading text-3xl sm:text-[2.35rem] text-[#29251F] text-balance">
              Ocho encuentros para comenzar tu práctica
            </h2>
            <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
              Explora los ocho módulos del programa introductorio. Esta ficha presenta la estructura
              temática sin habilitar checkout ni matrícula automática mientras se confirma la nueva fecha.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {moduleDetails.map((mod, idx) => {
              const isSelected = activeModuleIndex === idx;
              return (
                <button
                  key={mod.number}
                  type="button"
                  data-gsap-reveal
                  onClick={() => setActiveModuleIndex(idx)}
                  className={`text-left rounded-[12px] p-6 border transition-colors flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'bg-[#29251F] text-[#FAF7F2] border-[#29251F]'
                      : 'bg-white text-[#29251F] border-dashed border-[#D6D1C7] hover:border-[#856632]'
                  }`}
                >
                  <div className="space-y-2">
                    <p
                      className={`oryzo-label text-[11px] ${
                        isSelected ? 'text-[#C6A56D]' : 'text-[#856632]'
                      }`}
                    >
                      {mod.number}
                    </p>
                    <h3 className="oryzo-heading-sm text-lg">{mod.title}</h3>
                    <p
                      className={`oryzo-body text-xs sm:text-sm ${
                        isSelected ? 'text-[#FAF7F2]/85' : 'text-[#5A5A56]'
                      }`}
                    >
                      {mod.summary}
                    </p>
                  </div>
                  <p
                    className={`oryzo-legal text-[10px] pt-3 border-t border-dashed ${
                      isSelected
                        ? 'border-white/25 text-[#FAF7F2]/80'
                        : 'border-[#D6D1C7] text-[#5A5A56]'
                    }`}
                  >
                    {mod.focus}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. ESTRUCTURA TEÓRICO-PRÁCTICA EN VIVO */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 border-b border-dashed border-[#D6D1C7] bg-white">
          <div data-gsap-reveal className="max-w-2xl mb-10 space-y-2">
            <p className="oryzo-label text-xs text-[#856632]">Metodología en vivo por Zoom</p>
            <h2 className="oryzo-heading text-3xl sm:text-[2.35rem] text-[#29251F]">
              Cuatro momentos en cada encuentro
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {classMoments.map((moment) => (
              <div
                key={moment.step}
                data-gsap-reveal
                className="rounded-[12px] bg-[#FAF7F2] border border-dashed border-[#D6D1C7] p-6 space-y-3"
              >
                <span className="font-data oryzo-label text-xs text-[#856632] block">
                  {moment.step}
                </span>
                <h3 className="oryzo-heading-sm text-xl text-[#29251F]">{moment.title}</h3>
                <p className="oryzo-body text-xs sm:text-sm text-[#5A5A56]">{moment.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. PREGUNTAS FRECUENTES + PUENTE AL ARCANO 2027 */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 bg-[#FAF7F2]">
          <div className="grid lg:grid-cols-12 gap-[18px] items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#29251F]">
                Dudas sobre el curso y su estado actual
              </h2>
              <div className="divide-y divide-dashed divide-[#D6D1C7] bg-white rounded-[12px] border border-dashed border-[#D6D1C7] px-6">
                {courseFaqs.map((faq, idx) => {
                  const open = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(open ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left oryzo-label text-xs sm:text-sm text-[#29251F]"
                      >
                        <span>{faq.question}</span>
                        {open ? (
                          <ChevronUp className="w-4 h-4 text-[#856632] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#856632] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </button>
                      {open && (
                        <p className="mt-3 oryzo-body text-sm text-[#5A5A56]">{faq.answer}</p>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="oryzo-legal text-[10px] text-[#5A5A56]">
                {FELIPE_PROFILE.credential}. {FELIPE_PROFILE.disclaimer}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 space-y-5">
              <HolisticPlate tone="ivory" className="inline-flex p-3">
                <AstrolabeCycle2027Art className="w-20 h-20" />
              </HolisticPlate>
              <p className="oryzo-label text-xs text-[#C24600]">Experiencia complementaria</p>
              <h3 className="oryzo-heading-sm text-2xl text-[#29251F]">
                Renueva tu energía para este 2027
              </h3>
              <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                Además de la formación en vivo, puedes explorar las sesiones individuales de
                acompañamiento, tarot evolutivo y limpiezas energéticas de Almas en Gratitud.
              </p>
              <div className="flex flex-wrap items-center gap-[18px] pt-2">
                <Link
                  href={ROUTES.almas.experiencias}
                  className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                >
                  Ver experiencia 2027
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(MAGIA_I_TRAINING.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-4 py-2 text-xs whitespace-nowrap"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
