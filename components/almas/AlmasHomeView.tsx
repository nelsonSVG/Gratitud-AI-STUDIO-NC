'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Coffee, GraduationCap, Headphones, MapPin, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ALMAS_SERVICES, MAGIA_I_TRAINING, MEDITATION_KIT, SHARED_EVENTS } from '@/lib/data/shared';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  HolisticMotifIcon,
  LunarCycleMotif,
  RadiantSunMotif,
  SacredCircleMotif,
  TarotArcanaMotif,
} from './SacredGeometry';
import {
  AlmasServiceIllustration,
  AstrolabeCycle2027Art,
  HolisticPlate,
  MagiaAlchemyArt,
  MeditationKitAltarArt,
  PhilosophySymbolArt,
  PodcastVoiceAuraArt,
  SolsticePolarityArt,
  SpaceSanctuaryArt,
} from '@/components/shared/HolisticLineArt';

export function AlmasHomeView() {
  const solsticeEvent = SHARED_EVENTS.find((e) => e.id === 'ritual-solsticio-invierno');

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
        {/* 1. HERO LUMINOSO EN MARFIL CON PARALLAX GSAP SOBRE RETRATO */}
        <section className="relative bg-white border-b border-dashed border-[#D6D1C7] overflow-hidden">
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center absolute right-3 top-1/2 -translate-y-1/2 z-20 select-none [writing-mode:vertical-rl]"
          >
            <span className="oryzo-label text-[10px] tracking-[0.2em] text-[#5A5A56] whitespace-nowrap">
              ALMAS EN GRATITUD · FELIPE TRUJILLO
            </span>
          </div>

          <div className="w-full px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <HolisticPlate tone="ivory" className="p-2 rounded-[10px]">
                  <RadiantSunMotif className="w-7 h-7 text-[#FF6100]" />
                </HolisticPlate>
                <p className="oryzo-label text-xs text-[#C24600]">
                  Almas en Gratitud · Felipe Trujillo
                </p>
              </div>

              <h1 className="oryzo-display text-[2.45rem] sm:text-[3.35rem] lg:text-[4rem] text-[#29251F] text-balance max-w-3xl">
                Un espacio de reflexión, símbolo y acompañamiento espiritual
              </h1>

              <p className="oryzo-label text-xs sm:text-sm text-[#5A5A56] max-w-2xl">
                {FELIPE_PROFILE.credential}
              </p>

              <p className="oryzo-body-lead text-lg sm:text-[21px] text-[#5A5A56] max-w-2xl">
                {FELIPE_PROFILE.roleSummary} Cada encuentro abre un diálogo sereno entre filosofía,
                simbolismo y presencia para acompañar tus procesos vitales.
              </p>

              <div className="flex flex-wrap items-center gap-[18px] pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera consultar sobre una sesión de acompañamiento en Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-[13px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                  Consultar una sesión
                </a>
                <Link
                  href={ROUTES.almas.felipe}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-[13px] whitespace-nowrap"
                >
                  Conocer trayectoria
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#FAF7F2]">
                <div data-gsap-parallax="14" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.photos.felipeTarot}
                    alt="Felipe Trujillo sosteniendo la carta de Tarot El Juicio en Almas en Gratitud"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 448px"
                    className="object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#29251F]/80 via-[#29251F]/25 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-[12px] border border-white/25 bg-white/95 backdrop-blur-sm p-4">
                  <p className="oryzo-heading-sm text-lg text-[#29251F]">Felipe Trujillo</p>
                  <p className="oryzo-label text-[10px] text-[#856632] mt-1">
                    Acompañamiento espiritual · Tarot · Constelaciones
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CONTRASTE EDITORIAL NOCTURNO ÚNICO — EXPERIENCIA DEL ARCANO 2027 */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-dashed border-[#40372E] bg-[#29251F] text-[#FAF7F2]">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-4">
                <HolisticPlate tone="night" className="p-3 shrink-0">
                  <div data-gsap-spin className="inline-flex">
                    <AstrolabeCycle2027Art className="w-20 h-20" />
                  </div>
                </HolisticPlate>
                <div className="space-y-1.5">
                  <LunarCycleMotif className="w-28 h-7 text-[#FF6100]" />
                  <p className="oryzo-label text-[11px] text-[#FFB98C]">
                    Ciclo de cierre y apertura · Experiencia simbólica
                  </p>
                </div>
              </div>
              <h2 className="oryzo-heading text-[2rem] sm:text-[2.45rem] text-[#FAF7F2] text-balance">
                Renueva tu energía para este 2027
              </h2>
              <ul className="space-y-2.5 pt-4 border-t border-dashed border-[#FF6100]/35">
                {ALMAS_SERVICES.filter((s) => s.featuredIn2027Cycle).map((s) => (
                  <li key={s.id} className="flex items-center gap-2.5 oryzo-label text-xs text-[#FAF7F2]/85">
                    <TarotArcanaMotif className="w-4 h-4 text-[#FF8A42] shrink-0" />
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#C6A56D]/40 bg-[#1B1814]">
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
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#29251F] via-[#29251F]/50 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="oryzo-label text-[10px] text-[#C6A56D]">Conecta · Sana · Transforma</p>
                    <p className="oryzo-label text-xs text-[#FAF7F2] mt-0.5">
                      Acompañamiento ciclo 2027
                    </p>
                  </div>
                  <SacredCircleMotif className="w-8 h-8 text-[#C6A56D] shrink-0" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="oryzo-body-lead text-lg sm:text-[21px] text-[#FAF7F2]/90">
                Suelta lo que pesa, equilibra tu energía y abre el camino a un año pleno y en armonía.
                Una sesión individual que integra limpieza energética, lectura personalizada de tarot
                con consejos de cuidado para el 2027, sanación y liberación energético-somática.
              </p>
              <div className="flex flex-wrap items-center gap-[18px]">
                <Link
                  href={ROUTES.almas.experiencias}
                  className="oryzo-ghost-btn-dark inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                >
                  Explorar experiencia 2027
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quiero consultar por la experiencia Renueva tu energía para este 2027.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-label text-xs text-[#C6A56D] border-b border-[#C6A56D]/70 pb-1 hover:text-white transition-colors"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SERVICIOS Y ACOMPAÑAMIENTOS EN LUZ MARFIL (01–07) */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-dashed border-[#D6D1C7] bg-[#FAF7F2]">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-[18px] items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="oryzo-label text-xs text-[#856632]">
                01. Acompañamiento individual y sistémico
              </p>
              <h2 className="oryzo-heading text-3xl sm:text-[2.35rem] text-[#29251F] text-balance">
                Sesiones y servicios para revisión
              </h2>
              <p className="oryzo-body text-sm sm:text-base text-[#5A5A56] max-w-2xl">
                Cada línea de trabajo aborda preguntas vitales desde el diálogo simbólico, la escucha
                somática y el orden sistémico, sin fijar tarifas ni prometer resultados clínicos.
              </p>
              <div className="pt-1">
                <Link
                  href={ROUTES.almas.servicios}
                  className="oryzo-label inline-flex items-center gap-2 text-xs text-[#29251F] border-b border-[#856632]/70 pb-1 hover:text-[#856632] transition-colors"
                >
                  Ver los 7 servicios en detalle
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-white">
                <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.almasSesionesEspiritual}
                    alt="Mesa de lectura simbólica de tarot terapéutico, cuarzo, sol dorado y taza de café sobre lino natural"
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-[18px] border-t border-b border-dashed border-[#D6D1C7] py-8">
            {ALMAS_SERVICES.map((service, index) => (
              <div
                key={service.id}
                data-gsap-reveal
                className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 flex flex-col sm:flex-row items-start gap-5 hover:border-[#FF6100] transition-colors"
              >
                <HolisticPlate tone="ivory" className="p-2.5 shrink-0">
                  <HolisticMotifIcon motifId={service.motifId} className="w-20 h-20" />
                </HolisticPlate>
                <div className="space-y-2">
                  <p className="font-data oryzo-label text-[11px] text-[#C24600]">
                    0{index + 1} · {service.modalityNote}
                  </p>
                  <h3 className="oryzo-heading-sm text-xl text-[#29251F]">{service.name}</h3>
                  <p className="oryzo-body text-sm text-[#5A5A56]">{service.shortDescription}</p>
                </div>
              </div>
            ))}

            <a
              href={buildWhatsAppUrl(
                'Hola Felipe, quisiera orientación para elegir la sesión de Almas en Gratitud más adecuada.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-gsap-reveal
              className="group rounded-[12px] border border-dashed border-[#FF6100]/45 bg-[#29251F] text-[#FAF7F2] p-6 flex flex-col sm:flex-row items-start gap-5 hover:bg-[#3A332A] transition-colors"
            >
              <HolisticPlate tone="night" className="p-2.5 shrink-0">
                <PhilosophySymbolArt className="w-20 h-20" />
              </HolisticPlate>
              <div className="space-y-2">
                <p className="font-data oryzo-label text-[11px] text-[#FFB98C] inline-flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Orientación directa · WhatsApp
                </p>
                <h3 className="oryzo-heading-sm text-xl text-white">
                  ¿No sabes qué modalidad elegir?
                </h3>
                <p className="oryzo-body text-sm text-[#FAF7F2]/80">
                  Conversa directamente con Felipe para acordar formato, momento y enfoque de tu
                  sesión.
                </p>
              </div>
            </a>
          </div>

          <p className="mt-6 oryzo-legal text-[10px] text-[#5A5A56] max-w-4xl">
            {FELIPE_PROFILE.disclaimer}
          </p>
        </section>

        {/* 4. FORMACIÓN MAGIA I + EXPERIENCIA DEL SOLSTICIO */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-dashed border-[#D6D1C7] bg-white">
          <div className="grid lg:grid-cols-12 gap-[18px] items-stretch">
            <article
              data-gsap-reveal
              className="lg:col-span-6 rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#FAF7F2] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/9] w-full bg-[#ECEAE2] overflow-hidden">
                <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.almasMagiaCirculo}
                    alt="Cuaderno artesanal, pluma de latón, vela, cuarzo, astrolabio solar y taza de espresso para el curso Magia I"
                    fill
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between border-t border-dashed border-[#D6D1C7]">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 oryzo-label text-xs text-[#C24600]">
                        <GraduationCap className="w-4 h-4 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
                        Formación exclusiva de Almas en Gratitud
                      </div>
                      <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#29251F]">
                        {MAGIA_I_TRAINING.title}: Fundamentos de la práctica mágica
                      </h2>
                    </div>
                    <HolisticPlate tone="ivory" className="p-2.5 shrink-0">
                      <MagiaAlchemyArt className="w-16 h-16" />
                    </HolisticPlate>
                  </div>
                  <p className="oryzo-label text-xs text-[#29251F]/80">{MAGIA_I_TRAINING.format}</p>
                  <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                    {MAGIA_I_TRAINING.summary}
                  </p>
                  <p className="oryzo-legal text-[10px] text-[#5A5A56]">
                    {MAGIA_I_TRAINING.nextDateStatus} · {MAGIA_I_TRAINING.destinationStatus}
                  </p>
                </div>
                <div>
                  <Link
                    href={ROUTES.almas.formacion}
                    className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                  >
                    Explorar el programa de Magia I
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            <article
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="lg:col-span-6 rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#FAF7F2] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/9] w-full bg-[#ECEAE2] overflow-hidden">
                <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.photos.espacioInterior}
                    alt="Espacio de experiencias holísticas y rituales presenciales en Gratitud Coffee"
                    fill
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between border-t border-dashed border-[#D6D1C7]">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 oryzo-label text-xs text-[#C24600]">
                        <Calendar className="w-4 h-4 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
                        Experiencias y calendario
                      </div>
                      {solsticeEvent && (
                        <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#29251F]">
                          {solsticeEvent.title}
                        </h2>
                      )}
                    </div>
                    <HolisticPlate tone="ivory" className="p-2.5 shrink-0">
                      <SolsticePolarityArt className="w-16 h-16" />
                    </HolisticPlate>
                  </div>
                  {solsticeEvent && (
                    <>
                      <p className="oryzo-label text-xs text-[#29251F]/80">
                        {solsticeEvent.subtitle} · {solsticeEvent.dateTimeLabel}
                      </p>
                      <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                        {solsticeEvent.description}
                      </p>
                      <div className="p-4 rounded-[12px] bg-white border border-dashed border-[#D6D1C7] space-y-1.5">
                        <p className="oryzo-label text-[11px] text-[#29251F]">
                          Organiza:{' '}
                          <span className="text-[#5A5A56]">{solsticeEvent.organizerLabel}</span>
                        </p>
                        <p className="oryzo-label text-[11px] text-[#29251F]">
                          Lugar: <span className="text-[#5A5A56]">{solsticeEvent.venueLabel}</span>
                        </p>
                        <p className="oryzo-legal text-[10px] text-[#5A5A56]">
                          {solsticeEvent.priceLabel} · {solsticeEvent.capacityLabel}
                        </p>
                        <p className="oryzo-label text-[10px] text-[#C24600] pt-1">
                          {solsticeEvent.yearStatus}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-[18px]">
                  <Link
                    href={ROUTES.almas.experiencias}
                    className="almas-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                  >
                    Ver experiencias y calendario
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      solsticeEvent?.whatsappContext ?? 'Hola, quiero consultar sobre experiencias.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oryzo-label text-xs text-[#29251F] border-b border-[#856632]/70 pb-1 hover:text-[#856632] transition-colors"
                  >
                    Consultar el evento
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 5. TRÍADA DEL ECOSISTEMA */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 bg-[#FAF7F2]">
          <div className="grid md:grid-cols-3 gap-[18px]">
            <div
              data-gsap-reveal
              className="rounded-[12px] bg-white border border-dashed border-[#D6D1C7] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-[#ECEAE2]">
                <Image
                  src={ASSETS.generated.gratitudMeditationKit}
                  alt="Meditation Kit de Gratitud Coffee"
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5 border-t border-dashed border-[#D6D1C7]">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="oryzo-label text-[11px] text-[#C24600] flex items-center gap-1.5">
                      <Coffee className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      Producto de Gratitud Coffee
                    </p>
                    <div className="rounded-[10px] bg-[#FFF7F1] border border-dashed border-[#FF6100]/30 p-1.5 shrink-0">
                      <MeditationKitAltarArt className="w-11 h-10" />
                    </div>
                  </div>
                  <h3 className="oryzo-heading-sm text-2xl text-[#29251F]">{MEDITATION_KIT.name}</h3>
                  <p className="oryzo-body text-sm text-[#5A5A56]">
                    Producto comercial de Gratitud Coffee para acompañar momentos de pausa. Al
                    abrirlo visitarás el sitio de Gratitud Coffee.
                  </p>
                </div>
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="oryzo-label inline-flex items-center gap-1.5 text-xs text-[#C24600] border-b border-[#FF6100]/60 pb-1 self-start hover:text-[#29251F] transition-colors"
                >
                  Visitar Meditation Kit en Gratitud Coffee
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="rounded-[12px] bg-white border border-dashed border-[#D6D1C7] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-[#ECEAE2]">
                <Image
                  src={ASSETS.generated.almasPodcastMicrofono}
                  alt="Estudio de grabación cálido con micrófono, lámpara, cuaderno y taza de café para el Podcast de Almas en Gratitud"
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5 border-t border-dashed border-[#D6D1C7]">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="oryzo-label text-[11px] text-[#C24600] flex items-center gap-1.5">
                      <Headphones className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      Audio y palabra
                    </p>
                    <div className="rounded-[10px] bg-[#FFF7F1] border border-dashed border-[#FF6100]/30 p-1.5 shrink-0">
                      <PodcastVoiceAuraArt className="w-11 h-11" />
                    </div>
                  </div>
                  <h3 className="oryzo-heading-sm text-2xl text-[#29251F]">
                    Podcast Almas en Gratitud
                  </h3>
                  <p className="oryzo-body text-sm text-[#5A5A56]">
                    Un espacio editorial en preparación para compartir reflexiones sobre filosofía,
                    espiritualidad y vida cotidiana.
                  </p>
                </div>
                <Link
                  href={ROUTES.almas.podcast}
                  className="oryzo-label inline-flex items-center gap-1.5 text-xs text-[#C24600] border-b border-[#FF6100]/60 pb-1 self-start hover:text-[#29251F] transition-colors"
                >
                  Ver estado del podcast
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              data-gsap-reveal
              data-gsap-delay="0.16"
              className="rounded-[12px] bg-white border border-dashed border-[#D6D1C7] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-[#ECEAE2]">
                <Image
                  src={ASSETS.photos.salaHolisticaWide}
                  alt="Salón real de Gratitud Coffee en Modelia con mural de tarot, mesas y espacio de pausa"
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5 border-t border-dashed border-[#D6D1C7]">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="oryzo-label text-[11px] text-[#C24600] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      Vínculo espacial
                    </p>
                    <div className="rounded-[10px] bg-[#FFF7F1] border border-dashed border-[#FF6100]/30 p-1.5 shrink-0">
                      <SpaceSanctuaryArt className="w-11 h-11" />
                    </div>
                  </div>
                  <h3 className="oryzo-heading-sm text-2xl text-[#29251F]">
                    El espacio Gratitud Coffee
                  </h3>
                  <p className="oryzo-body text-sm text-[#5A5A56]">
                    Algunos encuentros presenciales de Almas se realizan en el espacio físico de
                    Gratitud Coffee en Modelia, Bogotá.
                  </p>
                </div>
                <Link
                  href={ROUTES.gratitud.espacio}
                  className="oryzo-label inline-flex items-center gap-1.5 text-xs text-[#C24600] border-b border-[#FF6100]/60 pb-1 self-start hover:text-[#29251F] transition-colors"
                >
                  Conocer el espacio en Modelia
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
