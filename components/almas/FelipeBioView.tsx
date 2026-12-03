import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function FelipeBioView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        <EditorialSection tone="white" containerClassName="py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionKicker brand="almas">Trayectoria · Almas en Gratitud</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Felipe"
                accent="Trujillo"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="text-xs sm:text-sm font-semibold text-[#56554E]">
                {FELIPE_PROFILE.credential}
              </p>
              <p className="editorial-lead text-base sm:text-xl text-[#56554E] max-w-2xl">
                Su trabajo une el rigor del pensamiento filosófico y teológico con la escucha
                simbólica y el acompañamiento espiritual. Como anfitrión de Almas en Gratitud,
                propone conversaciones pausadas donde las preguntas vitales se abordan con respeto,
                profundidad y sentido práctico.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera consultar sobre una sesión de acompañamiento en Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                  Consultar una sesión
                </a>
                <Link
                  href={ROUTES.almas.servicios}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  Ver servicios
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-[16px] overflow-hidden bg-[#FAF7F2] border border-[#DFD8CC]">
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
        </EditorialSection>

        <EditorialSection tone="ivory" borderBottom={false} containerClassName="py-16">
          <div className="mb-10">
            <CelestialDivider symbol="orbit" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <div
              data-gsap-reveal
              className="rounded-[16px] border border-[#DFD8CC] bg-white overflow-hidden flex flex-col"
            >
              <div className="relative h-64 w-full bg-[#FAF7F2] border-b border-[#856632]/20">
                <Image
                  src={ASSETS.editorial.almasConstelacionFamiliaGold}
                  alt="Grabado en dorado #856632 de árbol de la vida con raíces profundas, anillos orbitales y constelaciones sobre formación académica y simbólica"
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-contain p-4 engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                  <BookOpen className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                  <span>Filosofía, teología y hermenéutica</span>
                </div>
                <h2 className="editorial-subheading text-2xl text-[#26221C]">
                  Formación académica y diálogo simbólico
                </h2>
                <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                  {FELIPE_PROFILE.credential}. Desde ese recorrido en teología, filosofía
                  contemporánea e investigación doctoral aborda el tarot, las constelaciones y las
                  prácticas energéticas como lenguajes simbólicos y hermenéuticos para leer la
                  propia historia con lucidez, sin dogmas cerrados.
                </p>
              </div>
            </div>

            <div
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="rounded-[16px] border border-[#DFD8CC] bg-white overflow-hidden flex flex-col"
            >
              <div className="relative h-64 w-full bg-[#FAF7F2] border-b border-[#856632]/20">
                <Image
                  src={ASSETS.editorial.almasHolisticEmblemGold}
                  alt="Grabado circular en dorado #856632 de manos sosteniendo el sol, la luna y loto para acompañamiento contemplativo"
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-contain p-4 engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#856632] block">
                  Marco ético y alcance
                </span>
                <h2 className="editorial-subheading text-2xl text-[#26221C]">
                  Acompañamiento contemplativo, no clínico
                </h2>
                <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                  {FELIPE_PROFILE.disclaimer}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-5">
            <div className="rounded-[16px] border border-[#DFD8CC] bg-white p-6 space-y-2">
              <p className="font-data text-xs font-semibold uppercase text-[#856632]">01 · Teología</p>
              <h3 className="editorial-subheading text-lg text-[#26221C]">Lectura de sentido y mito</h3>
              <p className="editorial-body text-xs sm:text-sm text-[#56554E]">
                Comprensión histórica y simbólica de las tradiciones espirituales para dialogar
                preguntas profundas con respeto y criterio.
              </p>
            </div>
            <div className="rounded-[16px] border border-[#DFD8CC] bg-white p-6 space-y-2">
              <p className="font-data text-xs font-semibold uppercase text-[#856632]">02 · Filosofía</p>
              <h3 className="editorial-subheading text-lg text-[#26221C]">Rigor conceptual y escucha</h3>
              <p className="editorial-body text-xs sm:text-sm text-[#56554E]">
                Maestría en Filosofía Contemporánea y estudios doctorales puestos al servicio de
                conversaciones claras sobre decisiones, vínculos y presencia.
              </p>
            </div>
            <div className="rounded-[16px] border border-[#DFD8CC] bg-white p-6 space-y-2">
              <p className="font-data text-xs font-semibold uppercase text-[#856632]">03 · Oficio compartido</p>
              <h3 className="editorial-subheading text-lg text-[#26221C]">Puente con el espacio vivo</h3>
              <p className="editorial-body text-xs sm:text-sm text-[#56554E]">
                Encuentros individuales, ciclos como Magia I en vivo y acompañamiento sereno
                articulado con el refugio de Modelia.
              </p>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
