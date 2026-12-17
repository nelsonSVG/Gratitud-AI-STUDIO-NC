'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  ChevronDown,
  ChevronUp,
  Compass,
  GraduationCap,
  MessageCircle,
  Video,
} from 'lucide-react';
import { MAGIA_I_TRAINING } from '@/lib/data/shared';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function MagiaTrainingView() {
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const moduleDetails = MAGIA_I_TRAINING.moduleDetails ?? [];
  const classMoments = MAGIA_I_TRAINING.classMoments ?? [];
  const courseFaqs = MAGIA_I_TRAINING.courseFaqs ?? [];

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        {/* 1. HERO CON GRABADO DE ALQUIMIA & CONSTELACIONES */}
        <EditorialSection tone="ivory" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker brand="almas">Almas en Gratitud · Formación en vivo</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Curso de Magia I:"
                accent="fundamentos de la práctica"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E]">
                {MAGIA_I_TRAINING.summary}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(MAGIA_I_TRAINING.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                  {MAGIA_I_TRAINING.ctaLabel}
                </a>
                <Link
                  href={ROUTES.almas.sobreMi}
                  className="almas-ghost-btn inline-flex items-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  Conocer al docente
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative aspect-[4/3] w-full max-w-[500px]">
                <Image
                  src={ASSETS.editorial.lineartAlchemyMagiaGold}
                  alt="Grabado filosófico en dorado #856632 con códice abierto, astrolabio, luna creciente y constelaciones para Magia I"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-contain engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Barra de fichas técnicas */}
          <div className="mt-12 pt-8 border-t border-[#DFD8CC] grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Video className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#56554E]">Modalidad</p>
                <p className="text-xs font-semibold text-[#26221C] mt-1">{MAGIA_I_TRAINING.format}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CalendarClock className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#56554E]">Próxima cohorte</p>
                <p className="text-xs font-semibold text-[#26221C] mt-1">
                  {MAGIA_I_TRAINING.nextDateStatus}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <GraduationCap className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#56554E]">Inscripción</p>
                <p className="text-xs font-semibold text-[#26221C] mt-1">
                  {MAGIA_I_TRAINING.destinationStatus}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Compass className="w-4 h-4 text-[#856632] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#56554E]">Docente</p>
                <p className="text-xs font-semibold text-[#26221C] mt-1">{FELIPE_PROFILE.name}</p>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 2. EXPLORADOR DE LOS 8 MÓDULOS */}
        <EditorialSection tone="white" containerClassName="py-16">
          <div data-gsap-reveal className="max-w-3xl mb-10 space-y-3">
            <SectionKicker brand="almas">Programa temático · 8 sesiones</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Ocho encuentros para"
              accent="comenzar tu práctica"
              accentStyle="italic"
              accentColorClass="text-[#856632]"
            />
            <p className="editorial-body text-sm sm:text-base text-[#56554E]">
              Explora los ocho módulos del programa introductorio. Esta ficha presenta la estructura
              temática sin habilitar checkout ni matrícula automática mientras se confirma la nueva fecha.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {moduleDetails.map((mod, idx) => {
              const isSelected = activeModuleIndex === idx;
              return (
                <button
                  key={mod.number}
                  type="button"
                  data-gsap-reveal
                  onClick={() => setActiveModuleIndex(idx)}
                  className={`text-left rounded-[16px] p-6 border transition-colors flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'bg-[#221E19] text-[#FAF7F2] border-[#221E19]'
                      : 'bg-[#FAF7F2] text-[#26221C] border-[#DFD8CC] hover:border-[#856632]'
                  }`}
                >
                  <div className="space-y-2">
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-[0.06em] ${
                        isSelected ? 'text-[#C6A56D]' : 'text-[#856632]'
                      }`}
                    >
                      {mod.number}
                    </p>
                    <h3 className="editorial-subheading text-lg">{mod.title}</h3>
                    <p
                      className={`editorial-body text-xs sm:text-sm ${
                        isSelected ? 'text-[#FAF7F2]/85' : 'text-[#56554E]'
                      }`}
                    >
                      {mod.summary}
                    </p>
                  </div>
                  <p
                    className={`text-[11px] pt-3 border-t ${
                      isSelected
                        ? 'border-white/20 text-[#FAF7F2]/80'
                        : 'border-[#DFD8CC] text-[#56554E]'
                    }`}
                  >
                    {mod.focus}
                  </p>
                </button>
              );
            })}
          </div>
        </EditorialSection>

        {/* 3. ESTRUCTURA EN VIVO */}
        <EditorialSection tone="ivory" containerClassName="py-16">
          <div data-gsap-reveal className="max-w-2xl mb-10 space-y-2">
            <SectionKicker brand="almas">Metodología en vivo por Zoom</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Cuatro momentos en"
              accent="cada encuentro"
              accentStyle="italic"
              accentColorClass="text-[#856632]"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {classMoments.map((moment) => (
              <div
                key={moment.step}
                data-gsap-reveal
                className="rounded-[16px] bg-white border border-[#DFD8CC] p-6 space-y-3"
              >
                <span className="font-data text-xs font-semibold text-[#856632] block">
                  {moment.step}
                </span>
                <h3 className="editorial-subheading text-xl text-[#26221C]">{moment.title}</h3>
                <p className="editorial-body text-xs sm:text-sm text-[#56554E]">{moment.detail}</p>
              </div>
            ))}
          </div>
        </EditorialSection>

        {/* 4. PREGUNTAS FRECUENTES + CICLO 2027 */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-16">
          <div className="mb-10">
            <CelestialDivider symbol="orbit" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="editorial-subheading text-2xl sm:text-3xl text-[#26221C]">
                Dudas sobre el curso y su estado actual
              </h2>
              <div className="divide-y divide-[#DFD8CC] bg-[#FAF7F2] rounded-[16px] border border-[#DFD8CC] px-6">
                {courseFaqs.map((faq, idx) => {
                  const open = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="py-5">
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenFaqIndex(open ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-semibold text-[#26221C]"
                      >
                        <span>{faq.question}</span>
                        {open ? (
                          <ChevronUp className="w-4 h-4 text-[#856632] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#856632] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                        )}
                      </button>
                      {open && (
                        <p className="mt-3 editorial-body text-sm text-[#56554E]">{faq.answer}</p>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-[#56554E] leading-relaxed">
                {FELIPE_PROFILE.credential}. {FELIPE_PROFILE.disclaimer}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-[16px] border border-[#DFD8CC] bg-[#FAF7F2] p-6 sm:p-8 space-y-5">
              <div className="relative h-48 w-full rounded-[14px] bg-white border border-[#856632]/25 overflow-hidden">
                <Image
                  src={ASSETS.editorial.almasTrabajosEspiritualesGold}
                  alt="Grabado en dorado #856632 de llama ceremonial en mandala de triple luna para el ciclo 2027"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain p-3 engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
              <SectionKicker brand="almas">Experiencia complementaria</SectionKicker>
              <h3 className="editorial-subheading text-2xl text-[#26221C]">
                Renueva tu energía para este 2027
              </h3>
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                Además de la formación en vivo, puedes explorar las sesiones individuales de
                acompañamiento, tarot evolutivo y limpiezas energéticas de Almas en Gratitud.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={ROUTES.almas.experiencias}
                  className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                >
                  Ver experiencia 2027
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(MAGIA_I_TRAINING.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-ghost-btn inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
