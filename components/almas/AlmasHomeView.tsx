'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Calendar,
  Coffee,
  Compass,
  GraduationCap,
  Headphones,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { ASSETS, CROSS_SITE, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ALMAS_SERVICES, MAGIA_I_TRAINING, MEDITATION_KIT, SHARED_EVENTS } from '@/lib/data/shared';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import { VISUAL_PHOTOS } from '@/lib/visual-assets';
import { getAlmasServiceArtwork } from './almas-artwork';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function AlmasHomeView() {
  const solsticeEvent = SHARED_EVENTS.find((e) => e.id === 'ritual-solsticio-invierno');

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        {/* 1. HERO SPLIT — ILUSTRACIÓN EMBLEMÁTICA EN DORADO #856632 (SIN FOTO SUPERPUESTA) */}
        <EditorialSection tone="ivory" containerClassName="py-10 sm:py-14 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker brand="almas">Almas en Gratitud · Felipe Trujillo</SectionKicker>

              <EditorialHeadline
                as="h1"
                size="hero"
                before="Un espacio de reflexión,"
                accent="símbolo y presencia"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
                className="text-[#26221C]"
              />

              <p className="text-xs sm:text-sm font-semibold text-[#56554E] max-w-2xl">
                {FELIPE_PROFILE.credential}
              </p>

              <p className="editorial-lead text-lg sm:text-xl text-[#56554E] max-w-[50ch]">
                {FELIPE_PROFILE.roleSummary} Cada encuentro abre un diálogo pausado entre
                filosofía, lenguaje arquetípico y escucha vital.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera consultar sobre una sesión de acompañamiento en Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2.5 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                  Consultar una sesión
                </a>
                <Link
                  href={ROUTES.almas.felipe}
                  className="almas-ghost-btn inline-flex items-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  Conocer trayectoria
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[540px]">
                <VisualArtwork
                  name="almasHolisticEmblem"
                  priority
                  expandable={false}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 2. BANDA FOCAL NOCTURNA — EXPERIENCIA CICLO 2027 */}
        <EditorialSection tone="night" containerClassName="py-16 lg:py-20">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4 space-y-5">
              <div>
                <SectionKicker tone="dark" brand="almas">
                  Ciclo de cierre y apertura
                </SectionKicker>
                <p className="text-xs text-[#C6A56D] mt-1">Experiencia simbólica 2027</p>
              </div>

              <EditorialHeadline
                size="section"
                before="Renueva tu energía"
                accent="para este 2027"
                accentStyle="italic"
                accentColorClass="text-[#C6A56D]"
                className="text-[#FAF7F2]"
              />

              <ul className="space-y-2.5 pt-4 border-t border-white/15">
                {ALMAS_SERVICES.filter((s) => s.featuredIn2027Cycle).map((s) => (
                  <li key={s.id} className="flex items-center gap-2.5 text-xs font-medium text-[#FAF7F2]/85">
                    <Sparkles className="w-3.5 h-3.5 text-[#C6A56D] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <div className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden border border-[#C6A56D]/35 bg-[#1B1814]">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.almasHeroSanacion}
                    alt="Cuenco tibetano, cuarzo, salvia, taza cálida y brújula ceremonial sobre madera oscura"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#221E19] via-[#221E19]/50 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C6A56D]">
                      Conecta · Sana · Transforma
                    </p>
                    <p className="text-xs font-medium text-[#FAF7F2] mt-0.5">
                      Acompañamiento ciclo 2027
                    </p>
                  </div>
                  <Compass className="w-6 h-6 text-[#C6A56D] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="editorial-lead text-base sm:text-lg text-[#FAF7F2]/90">
                Suelta lo que pesa, equilibra tu energía y abre el camino a un año pleno y en armonía.
                Una sesión individual que integra limpieza energética, lectura personalizada de tarot
                para el 2027, sanación y liberación energético-somática.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.almas.experiencias}
                  className="oryzo-ghost-btn-dark inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                >
                  Explorar experiencia 2027
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quiero consultar por la experiencia Renueva tu energía para este 2027.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-semibold text-[#C6A56D] border-b border-[#C6A56D]/60 pb-1 hover:text-white transition-colors"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 2B. QUIÉN ACOMPAÑA — FOTO DE FELIPE TRUJILLO & TRAYECTORIA FILOSÓFICA */}
        <EditorialSection tone="ivory" containerClassName="py-16 lg:py-20">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-[420px] mx-auto lg:mx-0 rounded-[18px] overflow-hidden border border-[#DFD8CC] bg-white">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-105">
                  <Image
                    src={ASSETS.photos.felipeTarot}
                    alt="Felipe Trujillo sosteniendo la carta de Tarot El Juicio en Almas en Gratitud"
                    fill
                    sizes="(max-width: 1024px) 92vw, 420px"
                    className="object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <SectionKicker brand="almas">Quién acompaña · Trayectoria y criterio</SectionKicker>
              <EditorialHeadline
                size="section"
                before="Felipe Trujillo:"
                accent="filosofía, teología y escucha simbólica"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-body text-base sm:text-lg text-[#56554E] max-w-[54ch]">
                {FELIPE_PROFILE.credential}. Su acompañamiento nace del cruce entre el rigor
                académico —hermenéutica, filosofía contemporánea y estudio de tradiciones
                simbólicas— y un diálogo cercano que invita a pensar y sentir sin dogmas.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-2 border-t border-[#DFD8CC]">
                <div className="rounded-[14px] bg-white border border-[#DFD8CC] p-4 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#856632]">
                    Formación base
                  </p>
                  <p className="text-xs font-semibold text-[#26221C]">
                    Teólogo y Magíster en Filosofía Contemporánea
                  </p>
                </div>
                <div className="rounded-[14px] bg-white border border-[#DFD8CC] p-4 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#856632]">
                    Profundización
                  </p>
                  <p className="text-xs font-semibold text-[#26221C]">
                    Estudios Doctorales en Filosofía y hermenéutica
                  </p>
                </div>
                <div className="rounded-[14px] bg-white border border-[#DFD8CC] p-4 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#856632]">
                    Enfoque ético
                  </p>
                  <p className="text-xs font-semibold text-[#26221C]">
                    Práctica contemplativa y simbólica, no clínica
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.almas.felipe}
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm whitespace-nowrap"
                >
                  Explorar biografía y enfoque
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera conocer más sobre tu acompañamiento y agendar una conversación inicial.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-semibold text-[#856632] border-b border-[#856632]/45 pb-1 hover:text-[#26221C] transition-colors"
                >
                  Conversar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 3. SERVICIOS Y ACOMPAÑAMIENTOS (01–07) */}
        <EditorialSection tone="white" containerClassName="py-16 lg:py-20">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <SectionKicker brand="almas">01. Acompañamiento individual y sistémico</SectionKicker>
              <EditorialHeadline
                size="section"
                before="Siete caminos de"
                accent="escucha y discernimiento"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-2xl">
                Cada línea de trabajo aborda preguntas vitales desde el diálogo simbólico, la
                escucha somática y el orden sistémico, sin fijar tarifas públicas ni prometer
                resultados clínicos.
              </p>
              <div className="pt-1">
                <Link
                  href={ROUTES.almas.servicios}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#26221C] border-b border-[#856632]/50 pb-1 hover:text-[#856632] transition-colors"
                >
                  Ver los 7 servicios en detalle
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full max-w-[440px] mx-auto lg:ml-auto rounded-[16px] overflow-hidden border border-[#DFD8CC] bg-[#FAF7F2]">
                <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.almasSesionesEspiritual}
                    alt="Mesa de lectura simbólica de tarot terapéutico, cuarzo, sol dorado y taza de café sobre lino natural"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-4">
            {ALMAS_SERVICES.map((service, index) => {
              const artwork = getAlmasServiceArtwork(service.id);
              return (
                <div
                  key={service.id}
                  data-gsap-reveal
                  className="rounded-[16px] border border-[#DFD8CC] bg-[#FAF7F2] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-6 hover:border-[#856632] transition-colors"
                >
                  <div className="relative w-full aspect-square sm:w-44 sm:h-44 rounded-[14px] bg-white border border-[#856632]/25 shrink-0 overflow-hidden">
                    <Image
                      src={artwork.src}
                      alt={artwork.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, 176px"
                      className="object-contain p-2.5 engraving-knockout"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="font-data text-[11px] font-semibold uppercase text-[#856632]">
                      0{index + 1} · {service.modalityNote}
                    </p>
                    <h3 className="editorial-subheading text-lg sm:text-xl text-[#26221C]">
                      {service.name}
                    </h3>
                    <p className="editorial-body text-sm text-[#56554E] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              );
            })}

            <a
              href={buildWhatsAppUrl(
                'Hola Felipe, quisiera orientación para elegir la sesión de Almas en Gratitud más adecuada.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-gsap-reveal
              className="group rounded-[16px] border border-[#3B332A] bg-[#221E19] text-[#FAF7F2] p-6 flex flex-col sm:flex-row items-start gap-5 hover:bg-[#322C24] transition-colors"
            >
              <div className="rounded-[14px] bg-white/10 border border-white/15 p-3 shrink-0">
                <MessageCircle className="w-10 h-10 text-[#C6A56D]" strokeWidth={1.4} aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C6A56D]">
                  Orientación directa · WhatsApp
                </p>
                <h3 className="editorial-subheading text-xl text-white">
                  ¿No sabes qué modalidad elegir?
                </h3>
                <p className="editorial-body text-sm text-[#FAF7F2]/80">
                  Conversa directamente con Felipe para acordar formato, momento y enfoque de tu
                  sesión.
                </p>
              </div>
            </a>
          </div>

          <p className="mt-6 text-xs text-[#56554E] max-w-4xl leading-relaxed">
            {FELIPE_PROFILE.disclaimer}
          </p>

          {/* ALMAS ALIADAS */}
          <div
            data-gsap-reveal
            className="mt-12 rounded-[18px] border border-[#856632]/30 bg-[#FAF7F2] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative aspect-[4/3] w-full max-w-[360px] rounded-[16px] bg-white border border-[#856632]/25 p-4">
                <Image
                  src={ASSETS.editorial.almasAliadasCircleGold}
                  alt="Grabado en dorado #856632 de círculo lunar, constelaciones y loto para Almas Aliadas"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-contain p-3 engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <SectionKicker brand="almas">04 · Red de acompañamiento · Almas Aliadas</SectionKicker>
              <EditorialHeadline
                size="section"
                before="Almas Aliadas:"
                accent="presencia compartida"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-[54ch]">
                Junto al acompañamiento de Felipe Trujillo, Almas en Gratitud teje una red de
                terapeutas, guías y facilitadores afines que comparten la misma ética de escucha,
                cuidado y encuentro en el refugio de Gratitud Coffee.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.almas.aliadas}
                  className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                >
                  Explorar Almas Aliadas
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera conocer más sobre Almas Aliadas y cómo participar.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-semibold text-[#856632] border-b border-[#856632]/45 pb-1 hover:text-[#26221C] transition-colors"
                >
                  Postular una alianza
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 4. FORMACIÓN MAGIA I + SOLSTICIO (GRABADO ALQUIMIA & FOTO REAL) */}
        <EditorialSection tone="ivory" containerClassName="py-16 lg:py-20">
          <div className="mb-10">
            <CelestialDivider brand="almas" symbol="star" />
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <article
              data-gsap-reveal
              className="lg:col-span-6 rounded-[16px] border border-[#DFD8CC] bg-white overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-square w-full max-h-[380px] bg-[#FAF7F2] flex items-center justify-center p-6">
                <Image
                  src={ASSETS.editorial.lineartAlchemyMagiaGold}
                  alt="Grabado editorial en dorado #856632 con libro abierto de símbolos, astrolabio, luna y constelaciones para Magia I"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-contain p-4 engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between border-t border-[#DFD8CC]">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                    <GraduationCap className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                    Formación exclusiva de Almas en Gratitud
                  </div>
                  <h2 className="editorial-subheading text-2xl sm:text-3xl text-[#26221C]">
                    {MAGIA_I_TRAINING.title}: Fundamentos de la práctica mágica
                  </h2>
                  <p className="text-xs font-semibold text-[#56554E]">{MAGIA_I_TRAINING.format}</p>
                  <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                    {MAGIA_I_TRAINING.summary}
                  </p>
                  <p className="text-xs text-[#56554E]">
                    {MAGIA_I_TRAINING.nextDateStatus} · {MAGIA_I_TRAINING.destinationStatus}
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href={ROUTES.almas.formacion}
                    className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                  >
                    Explorar el programa de Magia I
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            <article
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="lg:col-span-6 rounded-[16px] border border-[#DFD8CC] bg-white overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-[#EFECE3] overflow-hidden">
                <div data-gsap-parallax="10" className="absolute inset-0 scale-105">
                  <Image
                    src={VISUAL_PHOTOS.room.src}
                    alt="Espacio real de Gratitud Coffee en Modelia"
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between border-t border-[#DFD8CC]">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                    <Calendar className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                    Experiencias y calendario
                  </div>
                  {solsticeEvent && (
                    <>
                      <h2 className="editorial-subheading text-2xl sm:text-3xl text-[#26221C]">
                        {solsticeEvent.title}
                      </h2>
                      <p className="text-xs font-semibold text-[#56554E]">
                        {solsticeEvent.subtitle} · {solsticeEvent.dateTimeLabel}
                      </p>
                      <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                        {solsticeEvent.description}
                      </p>
                      <div className="p-4 rounded-[12px] bg-[#FAF7F2] border border-[#DFD8CC] space-y-1 text-xs">
                        <p className="text-[#26221C]">
                          <span className="font-semibold">Organiza:</span> {solsticeEvent.organizerLabel}
                        </p>
                        <p className="text-[#26221C]">
                          <span className="font-semibold">Lugar:</span> {solsticeEvent.venueLabel}
                        </p>
                        <p className="text-[#56554E]">
                          {solsticeEvent.priceLabel} · {solsticeEvent.capacityLabel}
                        </p>
                        <p className="font-semibold text-[#856632] pt-1">
                          {solsticeEvent.yearStatus}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href={ROUTES.almas.experiencias}
                    className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                  >
                    Ver experiencias y calendario
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      solsticeEvent?.whatsappContext ?? 'Hola, quiero consultar sobre experiencias.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-semibold text-[#26221C] border-b border-[#856632]/50 pb-1 hover:text-[#856632] transition-colors"
                  >
                    Consultar el evento
                  </a>
                </div>
              </div>
            </article>
          </div>
        </EditorialSection>

        {/* 5. TRÍADA DE GRATITUD: MEDITATION KIT + PODCAST INTERIORMENTE + ESPACIO MODELIA */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-16 lg:py-20">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Meditation Kit bridge */}
            <div
              data-gsap-reveal
              className="rounded-[16px] bg-[#FAF7F2] border border-[#DFD8CC] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-square w-full bg-[#EFECE3]">
                <Image
                  src={ASSETS.editorial.photoMeditationKit}
                  alt="Taza artesanal, granos de café, salvia y libreta del Meditation Kit"
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5 border-t border-[#DFD8CC]">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FF6100] flex items-center gap-1.5">
                    <Coffee className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                    Producto de Gratitud Coffee
                  </p>
                  <h3 className="editorial-subheading text-2xl text-[#26221C]">{MEDITATION_KIT.name}</h3>
                  <p className="editorial-body text-sm text-[#56554E]">
                    Producto comercial de Gratitud Coffee para acompañar momentos de pausa. Al
                    abrirlo visitarás el sitio de Gratitud Coffee.
                  </p>
                </div>
                <a
                  href={CROSS_SITE.gratitud.meditationKitLanding}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FF6100] border-b border-[#FF6100]/45 pb-1 self-start hover:text-[#26221C] transition-colors"
                >
                  Visitar Meditation Kit
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Podcast Interiormente */}
            <div
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="rounded-[16px] bg-[#FAF7F2] border border-[#DFD8CC] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-square w-full bg-[#FAF7F2]">
                <Image
                  src={ASSETS.editorial.lineartPodcastSoulGold}
                  alt="Ilustración line art en dorado #856632 de micrófono y ondas acústicas bajo luna creciente para Interiormente"
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-contain p-3 engraving-knockout"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5 border-t border-[#DFD8CC]">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#856632] flex items-center gap-1.5">
                    <Headphones className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                    Audio y palabra
                  </p>
                  <h3 className="editorial-subheading text-2xl text-[#26221C]">Interiormente</h3>
                  <p className="editorial-body text-sm text-[#56554E]">
                    Un espacio editorial en preparación para compartir reflexiones sobre filosofía,
                    espiritualidad y vida cotidiana.
                  </p>
                </div>
                <Link
                  href={ROUTES.almas.podcast}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#856632] border-b border-[#856632]/45 pb-1 self-start hover:text-[#26221C] transition-colors"
                >
                  Ver estado del podcast
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Espacio Modelia */}
            <div
              data-gsap-reveal
              data-gsap-delay="0.16"
              className="rounded-[16px] bg-[#FAF7F2] border border-[#DFD8CC] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-square w-full bg-[#EFECE3]">
                <Image
                  src={ASSETS.photos.salaHolisticaWide}
                  alt="Salón real de Gratitud Coffee en Modelia con mural de tarot, mesas y espacio de pausa"
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5 border-t border-[#DFD8CC]">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FF6100] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                    Vínculo espacial
                  </p>
                  <h3 className="editorial-subheading text-2xl text-[#26221C]">
                    El espacio Gratitud Coffee
                  </h3>
                  <p className="editorial-body text-sm text-[#56554E]">
                    Algunos encuentros presenciales de Almas se realizan en el espacio físico de
                    Gratitud Coffee en Modelia, Bogotá.
                  </p>
                </div>
                <a
                  href={CROSS_SITE.gratitud.espacio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FF6100] border-b border-[#FF6100]/45 pb-1 self-start hover:text-[#26221C] transition-colors"
                >
                  Conocer el espacio en Modelia
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
