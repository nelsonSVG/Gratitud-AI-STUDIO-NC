import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { LunarCycleMotif } from './SacredGeometry';
import {
  AlmasServiceIllustration,
  HolisticPlate,
  PhilosophySymbolArt,
} from '@/components/shared/HolisticLineArt';

export function FelipeBioView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
        <section className="relative bg-white border-b border-dashed border-[#D6D1C7]">
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center absolute right-3 top-1/2 -translate-y-1/2 z-10 select-none [writing-mode:vertical-rl]"
          >
            <span className="oryzo-label text-[10px] tracking-[0.2em] text-[#5A5A56] whitespace-nowrap">
              TRAYECTORIA · FELIPE TRUJILLO
            </span>
          </div>

          <div className="w-full px-5 sm:px-8 lg:px-14 py-12 lg:py-20 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-7 space-y-6">
              <LunarCycleMotif className="w-32 h-8 text-[#856632]" />
              <p className="oryzo-label text-xs text-[#856632]">Trayectoria · Almas en Gratitud</p>
              <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.6rem] text-[#29251F] text-balance">
                {FELIPE_PROFILE.name}
              </h1>
              <p className="oryzo-label text-xs sm:text-sm text-[#5A5A56]">
                {FELIPE_PROFILE.credential}
              </p>
              <p className="oryzo-body-lead text-base sm:text-xl text-[#5A5A56] max-w-2xl">
                Su trabajo une el rigor del pensamiento filosófico y teológico con la escucha
                simbólica y el acompañamiento espiritual. Como anfitrión de Almas en Gratitud,
                propone conversaciones pausadas donde las preguntas vitales se abordan con respeto,
                profundidad y sentido práctico.
              </p>

              <div className="flex flex-wrap gap-[18px] pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera consultar sobre una sesión de acompañamiento en Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-xs whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                  Consultar una sesión
                </a>
                <Link
                  href={ROUTES.almas.servicios}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs whitespace-nowrap"
                >
                  Ver servicios
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-[12px] overflow-hidden bg-[#FAF7F2] border border-dashed border-[#D6D1C7]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.photos.felipePortrait}
                    alt="Retrato de Felipe Trujillo, fundador de Almas en Gratitud"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 384px"
                    className="object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full px-5 sm:px-8 lg:px-12 py-16">
          <div className="grid md:grid-cols-2 gap-[18px] items-stretch">
            <div
              data-gsap-reveal
              className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <HolisticPlate tone="ivory" className="p-2.5">
                  <PhilosophySymbolArt className="w-16 h-16" />
                </HolisticPlate>
                <BookOpen className="w-5 h-5 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h2 className="oryzo-heading-sm text-2xl text-[#29251F]">
                Formación académica y diálogo simbólico
              </h2>
              <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                {FELIPE_PROFILE.credential}. Desde esa formación interdisciplinaria aborda el tarot,
                las constelaciones y las prácticas energéticas no como dogmas cerrados, sino como
                lenguajes simbólicos para el discernimiento personal.
              </p>
            </div>

            <div
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <HolisticPlate tone="ivory" className="p-2.5">
                  <AlmasServiceIllustration motifId="lotus" className="w-16 h-16" />
                </HolisticPlate>
                <p className="oryzo-label text-xs text-[#C24600]">Marco ético y alcance</p>
              </div>
              <h2 className="oryzo-heading-sm text-2xl text-[#29251F]">
                Acompañamiento contemplativo, no clínico
              </h2>
              <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                {FELIPE_PROFILE.disclaimer}
              </p>
            </div>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
