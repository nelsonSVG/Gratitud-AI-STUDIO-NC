'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Coffee, GraduationCap, Headphones, MapPin, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { ALMAS_SERVICES, MAGIA_I_TRAINING, MEDITATION_KIT, SHARED_EVENTS } from '@/lib/data/shared';
import {
  HolisticMotifIcon,
  LunarCycleMotif,
  RadiantSunMotif,
  SacredCircleMotif,
  TarotArcanaMotif,
} from './SacredGeometry';

export function AlmasHomeView() {
  const solsticeEvent = SHARED_EVENTS.find((e) => e.id === 'ritual-solsticio-invierno');

  return (
    <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
      {/* 1. HERO IMPACTANTE DE ALMAS EN GRATITUD + PRESENTACIÓN DE FELIPE */}
      <section className="relative overflow-hidden border-b border-[#29251F]/12 bg-[#FAF7F2]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3">
              <RadiantSunMotif className="w-7 h-7 text-[#856632]" />
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#856632]">
                Almas en Gratitud · Felipe Trujillo
              </p>
            </div>

            <h1 className="font-almas-display text-4xl sm:text-5xl lg:text-[3.45rem] font-semibold leading-[1.06] text-[#29251F] text-balance">
              Un espacio de reflexión, símbolo y acompañamiento espiritual
            </h1>

            <p className="text-sm sm:text-base font-semibold text-[#444444] max-w-xl">
              {FELIPE_PROFILE.credential}
            </p>

            <p className="text-base text-[#444444] leading-relaxed max-w-xl">
              {FELIPE_PROFILE.roleSummary} Cada encuentro abre un diálogo sereno entre filosofía,
              simbolismo y presencia para acompañar tus procesos vitales.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={buildWhatsAppUrl(
                  'Hola Felipe, quisiera consultar sobre una sesión de acompañamiento en Almas en Gratitud.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAF7F2] bg-[#29251F] hover:bg-[#3B352D] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                Consultar una sesión
              </a>
              <Link
                href={ROUTES.almas.felipe}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#29251F] bg-white hover:bg-[#F0EBE1] border border-[#29251F]/18 rounded-lg transition-colors whitespace-nowrap"
              >
                Conocer trayectoria
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Composición visual derecha: retrato real de Felipe + atmósfera holística */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-[#29251F]/15 bg-[#29251F]">
              <Image
                src={ASSETS.photos.felipeTarot}
                alt="Felipe Trujillo sosteniendo la carta de Tarot El Juicio en Almas en Gratitud"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 448px"
                className="object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#29251F]/92 via-[#29251F]/50 to-transparent p-6 text-[#FAF7F2]">
                <p className="font-almas-display text-xl font-medium">Felipe Trujillo</p>
                <p className="text-xs text-[#DFC391] mt-0.5">
                  Acompañamiento espiritual · Tarot · Constelaciones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPERIENCIA DEL ARCANO 2027 (Atmósfera nocturna con fotografía holística) */}
      <section className="relative bg-[#29251F] text-[#FAF7F2] border-b border-white/10 overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <LunarCycleMotif className="w-36 h-9 text-[#C6A56D]" />
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A56D]">
              Ciclo de cierre y apertura · Experiencia simbólica
            </p>
            <h2 className="font-almas-display text-3xl sm:text-4xl font-semibold text-balance">
              Renueva tu energía para este 2027
            </h2>
            <p className="text-sm sm:text-base text-[#DDD5C7] leading-relaxed">
              Suelta lo que pesa, equilibra tu energía y abre el camino a un año pleno y en armonía.
              Una sesión individual que integra limpieza energética, lectura personalizada de tarot
              con consejos de cuidado para el 2027, sanación y liberación energético-somática.
            </p>
            <ul className="space-y-2 text-sm text-[#E8E2D6] pt-2 border-t border-white/10">
              {ALMAS_SERVICES.filter((s) => s.featuredIn2027Cycle).map((s) => (
                <li key={s.id} className="flex items-center gap-2.5 leading-snug">
                  <TarotArcanaMotif className="w-4 h-4 text-[#C6A56D] shrink-0" />
                  <span>{s.name}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={ROUTES.almas.experiencias}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#29251F] bg-[#C6A56D] hover:bg-[#D8BA86] rounded-lg transition-colors"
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
                className="text-sm font-semibold text-[#C6A56D] hover:text-white underline underline-offset-4"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#C6A56D]/25 bg-[#1E1A15]">
              <Image
                src={ASSETS.generated.almasHeroSanacion}
                alt="Cuenco tibetano, cuarzo, salvia, taza cálida y brújula ceremonial sobre madera oscura"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1A15]/90 via-[#1E1A15]/40 to-transparent p-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#C6A56D]">
                    Conecta · Sana · Transforma
                  </p>
                  <p className="font-almas-display text-lg text-[#FAF7F2]">
                    Acompañamiento para el ciclo 2027
                  </p>
                </div>
                <SacredCircleMotif className="w-9 h-9 text-[#C6A56D] shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICIOS Y ACOMPAÑAMIENTOS (Fotografía editorial + iconografía holística line art) */}
      <section className="py-14 sm:py-16 border-b border-[#29251F]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-10">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#856632]">
                01. Acompañamiento individual y sistémico
              </p>
              <h2 className="font-almas-display text-3xl sm:text-4xl font-semibold text-[#29251F] text-balance">
                Sesiones y servicios para revisión
              </h2>
              <p className="text-sm sm:text-base text-[#444444] leading-relaxed max-w-xl">
                Cada línea de trabajo aborda preguntas vitales desde el diálogo simbólico, la
                escucha somática y el orden sistémico, sin fijar tarifas ni prometer resultados clínicos.
              </p>
              <Link
                href={ROUTES.almas.servicios}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C24600] hover:underline pt-1"
              >
                Ver los 7 servicios en detalle
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#29251F]/12 bg-[#FAF7F2]">
                <Image
                  src={ASSETS.generated.almasSesionesEspiritual}
                  alt="Mesa de lectura simbólica de tarot terapéutico, cuarzo, sol dorado y taza de café sobre lino natural"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-2 border-t border-b border-[#29251F]/10 py-6">
            {ALMAS_SERVICES.map((service, index) => (
              <div key={service.id} className="py-4 flex items-start gap-4 border-b border-[#29251F]/6 last:border-b-0">
                <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#29251F]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <HolisticMotifIcon motifId={service.motifId} className="w-6 h-6 text-[#856632]" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-data text-[#856632]">0{index + 1} · {service.modalityNote}</p>
                  <h3 className="font-almas-display text-xl font-semibold text-[#29251F]">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#444444] leading-relaxed">{service.shortDescription}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#5A5A56] leading-relaxed max-w-3xl">
            {FELIPE_PROFILE.disclaimer}
          </p>
        </div>
      </section>

      {/* 4. FORMACIÓN MAGIA I (Guiada por almasengratitud.com) + AGENDA */}
      <section className="py-14 sm:py-16 border-b border-[#29251F]/12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-6 bg-[#29251F] text-[#FAF7F2] rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/9] w-full bg-[#1E1A15]">
              <Image
                src={ASSETS.generated.almasMagiaCirculo}
                alt="Cuaderno artesanal, pluma de latón, vela, cuarzo, astrolabio solar y taza de espresso para el curso Magia I"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#29251F] via-[#29251F]/30 to-transparent"
              />
            </div>

            <div className="p-8 pt-4 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A56D]">
                  <GraduationCap className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Formación exclusiva de Almas en Gratitud
                </div>
                <h2 className="font-almas-display text-3xl font-semibold">
                  {MAGIA_I_TRAINING.title}: Fundamentos de la práctica mágica
                </h2>
                <p className="text-sm text-[#DFC391]">{MAGIA_I_TRAINING.format}</p>
                <p className="text-sm text-[#DDD5C7] leading-relaxed">{MAGIA_I_TRAINING.summary}</p>
                <p className="text-xs text-[#C6BEB0]">
                  {MAGIA_I_TRAINING.nextDateStatus} · {MAGIA_I_TRAINING.destinationStatus}
                </p>
              </div>
              <div>
                <Link
                  href={ROUTES.almas.formacion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#29251F] bg-[#C6A56D] hover:bg-[#D8BA86] rounded-lg transition-colors"
                >
                  Explorar el programa de Magia I
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <article className="lg:col-span-6 bg-white rounded-2xl border border-[#29251F]/12 overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/9] w-full bg-[#ECE6DB]">
              <Image
                src={ASSETS.photos.espacioInterior}
                alt="Espacio de experiencias holísticas y rituales presenciales en Gratitud Coffee"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-8 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#856632]">
                  <Calendar className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Experiencias y agenda
                </div>
                {solsticeEvent && (
                  <>
                    <h2 className="font-almas-display text-2xl sm:text-3xl font-semibold text-[#29251F]">
                      {solsticeEvent.title}
                    </h2>
                    <p className="text-sm font-medium text-[#444444]">
                      {solsticeEvent.subtitle} · {solsticeEvent.dateTimeLabel}
                    </p>
                    <p className="text-sm text-[#444444] leading-relaxed">
                      {solsticeEvent.description}
                    </p>
                    <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#29251F]/10 text-xs space-y-1 text-[#444444]">
                      <p>
                        <strong className="text-[#29251F]">Organiza:</strong> {solsticeEvent.organizerLabel}
                      </p>
                      <p>
                        <strong className="text-[#29251F]">Lugar:</strong> {solsticeEvent.venueLabel}
                      </p>
                      <p>{solsticeEvent.priceLabel} · {solsticeEvent.capacityLabel}</p>
                      <p className="text-[#856632] font-medium pt-1">{solsticeEvent.yearStatus}</p>
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.almas.experiencias}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] bg-[#29251F] hover:bg-[#3A352D] rounded-lg transition-colors"
                >
                  Ver experiencias y agenda
                </Link>
                <a
                  href={buildWhatsAppUrl(solsticeEvent?.whatsappContext ?? 'Hola, quiero consultar sobre experiencias.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#C24600] hover:underline"
                >
                  Consultar el evento
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 5. MEDITATION KIT (DE GRATITUD COFFEE) + PODCAST + VÍNCULO CON GRATITUD COFFEE */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#FAF7F2] border border-[#29251F]/12 overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/10] w-full bg-[#ECE6DB]">
              <Image
                src={ASSETS.generated.gratitudMeditationKit}
                alt="Meditation Kit de Gratitud Coffee"
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C24600] flex items-center gap-1.5">
                  <Coffee className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Producto de Gratitud Coffee
                </p>
                <h3 className="font-almas-display text-2xl font-semibold text-[#29251F]">
                  {MEDITATION_KIT.name}
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">
                  Producto comercial de Gratitud Coffee para acompañar momentos de pausa. Al abrirlo
                  visitarás el sitio de Gratitud Coffee.
                </p>
              </div>
              <Link
                href={ROUTES.gratitud.meditationKitLanding}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C24600] hover:underline"
              >
                Visitar Meditation Kit en Gratitud Coffee
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#29251F]/12 overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/10] w-full bg-[#29251F]">
              <Image
                src={ASSETS.generated.almasPodcastMicrofono}
                alt="Estudio de grabación cálido con micrófono, lámpara, cuaderno y taza de café para el Podcast de Almas en Gratitud"
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#856632] flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Audio y palabra
                </p>
                <h3 className="font-almas-display text-2xl font-semibold text-[#29251F]">
                  Podcast Almas en Gratitud
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">
                  Un espacio editorial en preparación para compartir reflexiones sobre filosofía,
                  espiritualidad y vida cotidiana.
                </p>
              </div>
              <Link
                href={ROUTES.almas.podcast}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#29251F] hover:text-[#C24600]"
              >
                Ver estado del podcast
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF7F2] border border-[#29251F]/12 overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/10] w-full bg-[#ECE6DB]">
              <Image
                src={ASSETS.generated.gratitudHeroPour}
                alt="Café filtrado y encuentro en el espacio de Gratitud Coffee en Modelia"
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover object-right"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#34483C] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Vínculo espacial
                </p>
                <h3 className="font-almas-display text-2xl font-semibold text-[#29251F]">
                  El espacio Gratitud Coffee
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">
                  Algunos encuentros presenciales de Almas se realizan en el espacio físico de
                  Gratitud Coffee en Modelia, Bogotá.
                </p>
              </div>
              <Link
                href={ROUTES.gratitud.espacio}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#34483C] hover:underline"
              >
                Conocer el espacio en Modelia
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
