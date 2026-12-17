import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, MessageCircle, Video } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { AlmasServicesShortcuts } from './AlmasServicesShortcuts';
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
              <SectionKicker brand="almas">Sobre mí · Almas en Gratitud</SectionKicker>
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
                Su trabajo integra el rigor académico con las experiencias espirituales y el
                acompañamiento para la transformación de vida.
              </p>
              <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-2xl">
                Como anfitrión de Almas en Gratitud, propone espacios de encuentro para la
                sanación y el autoconocimiento.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera pedir una consulta de acompañamiento en Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                  Pedir una consulta
                </a>
                <Link
                  href={ROUTES.almas.servicios}
                  className="almas-ghost-btn inline-flex items-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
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
              className="rounded-[16px] border border-[#DFD8CC] bg-white p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                <BookOpen className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                <span>Formación</span>
              </div>
              <h2 className="editorial-subheading text-2xl text-[#26221C]">
                Formación académica
              </h2>
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                {FELIPE_PROFILE.credential}. Esta sección se completará con la información
                académica detallada que Felipe entregará próximamente.
              </p>
              <p className="rounded-[12px] border border-dashed border-[#856632]/50 bg-[#FAF7F2] p-4 text-xs text-[#56554E]">
                Espacio reservado: aquí irá el detalle de estudios, con fechas y títulos, cuando
                se entregue la información.
              </p>
            </div>

            <div
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="rounded-[16px] border border-[#DFD8CC] bg-white p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                <Video className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                <span>Cómo pedir una cita</span>
              </div>
              <h2 className="editorial-subheading text-2xl text-[#26221C]">
                Servicios y solicitud de sesiones
              </h2>
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                Las sesiones se coordinan directamente con Felipe según el servicio que buscas,
                en modalidad virtual o presencial. Revisa las siete líneas de acompañamiento y
                elige la que mejor conversa con tu momento.
              </p>
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                Modalidad virtual y presencial. Escríbele por WhatsApp con una breve descripción
                de lo que atraviesas y acordarán formato, momento y enfoque de tu sesión.
              </p>
              <div className="pt-1">
                <Link
                  href={ROUTES.almas.servicios}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#856632] border-b border-[#856632]/45 pb-1 hover:text-[#26221C] transition-colors"
                >
                  Ver los siete servicios
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* SERVICIOS (ATAJOS) */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-16">
          <div className="mb-10 max-w-2xl space-y-4">
            <SectionKicker brand="almas">Servicios · Siete líneas de acompañamiento</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Los servicios"
              accent="de Felipe"
              accentStyle="italic"
              accentColorClass="text-[#856632]"
            />
            <p className="editorial-body text-sm sm:text-base text-[#56554E]">
              Cada tarjeta describe un servicio y abre la conversación directa por WhatsApp.
              Modalidad virtual y presencial.
            </p>
          </div>
          <AlmasServicesShortcuts />
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
