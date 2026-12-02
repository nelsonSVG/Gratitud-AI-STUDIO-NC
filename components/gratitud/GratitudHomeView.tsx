'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Coffee, Gift, Globe, MapPin } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { useDemoStore } from '@/lib/demo-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { MEDITATION_KIT, SHARED_EVENTS, TASTING_MODALITIES } from '@/lib/data/shared';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeRitualSunMotif, RadiantSunMotif } from '@/components/almas/SacredGeometry';
import {
  CoffeeSunMandalaArt,
  HolisticPlate,
  MeditationKitAltarArt,
  OriginMountainSunArt,
  TastingModalityIllustration,
} from '@/components/shared/HolisticLineArt';

export function GratitudHomeView() {
  const { publicCoffees, labelDrafts } = useDemoStore();
  const flagshipCoffee =
    publicCoffees.find((c) => c.id === 'samsara-ombligon') ?? publicCoffees[0];

  const featuredCoffees = [
    publicCoffees.find((c) => c.id === 'samsara-ombligon'),
    publicCoffees.find((c) => c.id === 'ancestros-blend'),
    publicCoffees.find((c) => c.id === 'papayo-hidrohoney'),
    publicCoffees.find((c) => c.id === 'competencia-geisha'),
  ].filter((c): c is NonNullable<typeof c> => Boolean(c));

  const agendaPreview = SHARED_EVENTS.slice(0, 3);

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F6F5F0] text-[#222220]">
        {/* 1. HERO LUMINOSO MINIMALISTA CON PARALLAX GSAP */}
        <section className="relative bg-white border-b border-dashed border-[#D6D1C7] overflow-hidden">
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center absolute right-3 top-1/2 -translate-y-1/2 z-20 select-none [writing-mode:vertical-rl]"
          >
            <span className="oryzo-label text-[10px] tracking-[0.2em] text-[#5A5A56] whitespace-nowrap">
              GRATITUD COFFEE · MODELIA
            </span>
          </div>

          <div className="w-full px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-6 space-y-6 pr-0 lg:pr-6">
              <div className="flex items-center gap-3">
                <HolisticPlate className="p-2 rounded-[10px]">
                  <CoffeeRitualSunMotif className="w-7 h-7 text-[#FF6100]" />
                </HolisticPlate>
                <p className="oryzo-label text-[11px] sm:text-xs text-[#C24600]">
                  Modelia, Bogotá · Café de especialidad y ritual
                </p>
              </div>

              <h1 className="oryzo-display text-[2.5rem] sm:text-[3.4rem] lg:text-[4.1rem] text-[#222220] text-balance">
                Café para encontrarnos
              </h1>

              <p className="oryzo-body-lead text-lg sm:text-[21px] text-[#5A5A56] max-w-xl">
                Cafés colombianos de especialidad, ritual cotidiano, catas guiadas y un espacio
                sereno en Modelia para conversar alrededor de una buena taza.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={ROUTES.gratitud.cafes}
                  className="oryzo-pill-cta inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-[13px] whitespace-nowrap"
                >
                  Explorar nuestros cafés
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link
                  href={ROUTES.gratitud.agenda}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-[13px] whitespace-nowrap"
                >
                  Agenda y catas
                </Link>
              </div>

              <div className="pt-4 grid sm:grid-cols-2 gap-3 max-w-xl">
                <div className="rounded-[12px] border border-dashed border-[#FF6100]/40 bg-[#FFF7F1] p-4 space-y-1.5">
                  <p className="oryzo-label text-[11px] text-[#C24600]">
                    Espacio en Modelia, Bogotá
                  </p>
                  <p className="oryzo-body text-xs text-[#5A5A56]">
                    {publicCoffees.length} referencias de especialidad, barra de filtrados y agenda
                    compartida. Dirección y horarios por confirmar.
                  </p>
                </div>

                <Link
                  href={ROUTES.gratitud.espacio}
                  className="group rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] p-3 flex items-center gap-3 hover:border-[#FF6100] hover:bg-[#FFF7F1] transition-colors"
                >
                  <div className="relative w-16 h-14 rounded-[8px] overflow-hidden shrink-0 bg-[#ECEAE2]">
                    <Image
                      src={ASSETS.photos.barraOrigamiWide}
                      alt="Barra real de Gratitud Coffee en Modelia"
                      fill
                      sizes="64px"
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="oryzo-label text-[10px] text-[#C24600] block">
                      Recorrido real
                    </span>
                    <span className="oryzo-label text-xs text-[#222220] inline-flex items-center gap-1">
                      Ver el espacio
                      <ArrowRight className="w-3 h-3 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#ECEAE2]">
                <div data-gsap-parallax="14" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.gratitudHeroPour}
                    alt="Preparación de café filtrado con tetera cuello de cisne y granos tostados en Gratitud Coffee"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              {/* Sello ilustrativo line-art flotante con espacio propio */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 z-10 max-w-[230px] shadow-md rounded-[14px]">
                <HolisticPlate tone="ivory" className="flex-row gap-3 px-4 py-3 text-left">
                  <CoffeeSunMandalaArt className="w-16 h-16 shrink-0" />
                  <div>
                    <p className="oryzo-label text-[10px] text-[#C24600]">Ritual solar</p>
                    <p className="oryzo-body text-[11px] text-[#5A5A56] leading-snug mt-0.5">
                      Presencia y especialidad en cada vertido
                    </p>
                  </div>
                </HolisticPlate>
              </div>
            </div>
          </div>
        </section>

        {/* 2. GALERÍA CLARA DE EMPAQUES — NUESTROS CAFÉS */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-dashed border-[#D6D1C7] bg-[#F6F5F0]">
          {flagshipCoffee && (
            <div
              data-gsap-reveal
              className="grid lg:grid-cols-12 gap-[18px] items-center pb-14 border-b border-dashed border-[#D6D1C7]"
            >
              <div className="lg:col-span-4 space-y-5">
                <HolisticPlate className="inline-flex w-28 h-28">
                  <CoffeeSunMandalaArt className="w-24 h-24" />
                </HolisticPlate>
                <span className="oryzo-label text-xs text-[#C24600] block">
                  Nuestros cafés · Catálogo base
                </span>
                <h2 className="oryzo-heading text-[2rem] sm:text-[2.45rem] text-[#222220] text-balance">
                  No es solo una taza. Es origen y ritual.
                </h2>
              </div>

              <div className="lg:col-span-4 flex justify-center py-2">
                <div
                  data-gsap-bag
                  className="relative w-full max-w-[300px] flex items-center justify-center rounded-[12px] p-5 bg-white border border-dashed border-[#D6D1C7] shadow-sm"
                >
                  <StudioBagMockup
                    labelConfig={
                      labelDrafts[flagshipCoffee.id] ?? labelConfigFromCoffee(flagshipCoffee, 'es')
                    }
                    finish={flagshipCoffee.recommendedBag}
                    size="md"
                    className="w-full"
                  />
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <p className="oryzo-body-lead text-lg sm:text-[21px] text-[#5A5A56]">
                  Variedades seleccionadas y procesos de beneficio que resaltan su carácter en taza.
                  Dieciocho referencias documentadas entre microlotes de Huila, Quindío, Tolima y
                  Antioquia.
                </p>
                <div>
                  <Link
                    href={ROUTES.gratitud.cafes}
                    className="oryzo-label inline-flex items-center gap-2 text-xs sm:text-sm text-[#C24600] border-b border-[#FF6100]/60 pb-1 hover:text-[#222220] hover:border-[#222220] transition-colors"
                  >
                    Explorar las {publicCoffees.length} referencias
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Cuadrícula de 4 empaques destacados sobre tarjetas blancas luminosas */}
          <div className="pt-12 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="oryzo-label text-xs text-[#5A5A56]">
                Selección representativa · Bolsa azul, transparente y edición Navidad
              </p>
              <Link
                href={ROUTES.gratitud.cafes}
                className="oryzo-label text-xs text-[#222220] underline underline-offset-4 hover:text-[#C24600]"
              >
                Ver catálogo completo
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
              {featuredCoffees.map((coffee) => (
                <Link
                  key={coffee.id}
                  href={ROUTES.gratitud.cafes}
                  data-gsap-bag
                  className="group rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#FF6100] hover:-translate-y-0.5"
                >
                  <div className="flex justify-center py-3 rounded-[10px] bg-[#F6F5F0]">
                    <StudioBagMockup
                      labelConfig={labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es')}
                      finish={coffee.recommendedBag}
                      size="sm"
                      className="w-full"
                    />
                  </div>
                  <div className="mt-4 pt-4 border-t border-dashed border-[#D6D1C7] space-y-1.5">
                    <h3 className="oryzo-heading-sm text-base text-[#222220] group-hover:text-[#C24600] transition-colors">
                      {coffee.commercialName}
                    </h3>
                    <p className="oryzo-label text-[11px] text-[#5A5A56]">
                      {coffee.variety} · {coffee.presentation}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CATAS PARA REGALAR + ORIGEN Y PROCESOS */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-dashed border-[#D6D1C7] bg-white">
          <div className="grid lg:grid-cols-12 gap-[18px] items-stretch">
            <article
              data-gsap-reveal
              className="lg:col-span-6 rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] overflow-hidden flex flex-col justify-between"
            >
              <div className="grid sm:grid-cols-12 items-stretch flex-1">
                <div className="sm:col-span-5 relative min-h-[240px] bg-[#ECEAE2] overflow-hidden">
                  <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                    <Image
                      src={ASSETS.generated.gratitudCatasRegalo}
                      alt="Caja de regalo artesanal con café y taza cerámica para experiencias de cata"
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <span className="oryzo-label text-[11px] text-[#C24600] block">
                      Experiencias sensoriales
                    </span>
                    <h2 className="oryzo-heading-sm text-2xl sm:text-[26px] text-[#222220] text-balance">
                      Catas para regalar y compartir
                    </h2>
                    <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                      Cuatro modalidades pensadas para explorar aromas y procesos:{' '}
                      {TASTING_MODALITIES.map((m) => m.title.toLowerCase()).join(', ')}.
                    </p>
                    <div className="grid grid-cols-4 gap-2 pt-2">
                      {TASTING_MODALITIES.map((mod) => (
                        <div
                          key={mod.id}
                          className="rounded-[10px] bg-white border border-dashed border-[#FF6100]/30 p-2 flex flex-col items-center text-center"
                        >
                          <TastingModalityIllustration modalityId={mod.id} className="w-10 h-10" />
                          <span className="oryzo-label text-[9px] text-[#222220] mt-1">
                            {mod.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={ROUTES.gratitud.catas}
                      className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                    >
                      <Gift className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      Explorar catas
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            <article
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="lg:col-span-6 rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] overflow-hidden flex flex-col justify-between"
            >
              <div className="grid sm:grid-cols-12 items-stretch flex-1">
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6 order-2 sm:order-1">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <HolisticPlate className="p-2 rounded-[10px] shrink-0">
                        <OriginMountainSunArt className="w-12 h-12" />
                      </HolisticPlate>
                      <span className="oryzo-label text-[11px] text-[#C24600] block">
                        Beneficio y regiones
                      </span>
                    </div>
                    <h2 className="oryzo-heading-sm text-2xl sm:text-[26px] text-[#222220] text-balance">
                      Origen y procesos
                    </h2>
                    <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                      Microlotes de altura en regiones como Bruselas, Huila, con fermentaciones en
                      mosto anaeróbico, choque térmico e hidrohoney. Solicitudes institucionales e
                      internacionales bajo cotización personalizada.
                    </p>
                  </div>
                  <div>
                    <a
                      href={buildWhatsAppUrl(
                        'Hola, quisiera solicitar una cotización institucional o internacional de Gratitud Coffee.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="oryzo-label inline-flex items-center gap-2 text-xs text-[#C24600] border-b border-[#FF6100]/60 pb-1 hover:text-[#222220] hover:border-[#222220] transition-colors"
                    >
                      <Globe className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      Solicitar cotización
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="sm:col-span-5 relative min-h-[240px] bg-[#ECEAE2] order-1 sm:order-2 overflow-hidden">
                  <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                    <Image
                      src={ASSETS.generated.gratitudOrigenCerezas}
                      alt="Cerezas maduras de café colombiano en montañas andinas al amanecer"
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 4. MEDITATION KIT — ESCAPARATE LUMINOSO 3 COLUMNAS CON ALTAR LINE-ART */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-dashed border-[#D6D1C7] bg-[#F6F5F0]">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-4 space-y-5">
              <HolisticPlate className="inline-flex px-5 py-4" label="ALTAR DE 7 ELEMENTOS">
                <MeditationKitAltarArt className="w-28 h-24" />
              </HolisticPlate>
              <span className="oryzo-label text-xs text-[#C24600] block">
                Gratitud Coffee · Edición ritual
              </span>
              <h2 className="oryzo-heading text-[2rem] sm:text-[2.45rem] text-[#222220] text-balance">
                {MEDITATION_KIT.name}
              </h2>
              <p className="oryzo-legal text-[10px] text-[#5A5A56]">
                {MEDITATION_KIT.commercialStatus}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-white">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.generated.gratitudMeditationKit}
                    alt="Meditation Kit de Gratitud Coffee con café, taza cerámica, cuenco, salvia, palo santo, incienso y vela"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="oryzo-body-lead text-lg sm:text-[21px] text-[#5A5A56]">
                {MEDITATION_KIT.subtitle} Incluye{' '}
                {MEDITATION_KIT.contents.join(', ').toLowerCase()}.
              </p>

              <div className="flex flex-wrap items-center gap-[18px]">
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3 text-xs whitespace-nowrap"
                >
                  <Coffee className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Conocer el Meditation Kit
                </Link>
                <Link
                  href={ROUTES.gratitud.meditationKitProduct}
                  className="oryzo-label text-xs text-[#C24600] border-b border-[#FF6100]/50 pb-1 hover:text-[#222220] hover:border-[#222220] transition-colors"
                >
                  Ver ficha de producto
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. AGENDA UNIFICADA (EVENTOS + CATAS) Y EL ESPACIO EN MODELIA */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 border-b border-dashed border-[#D6D1C7] bg-white">
          <div className="grid lg:grid-cols-12 gap-[18px] items-start">
            <div data-gsap-reveal className="lg:col-span-4 space-y-5">
              <span className="oryzo-label text-xs text-[#C24600] block">
                Programación en Modelia
              </span>
              <h2 className="oryzo-heading text-3xl sm:text-[2.25rem] text-[#222220] text-balance">
                Agenda de eventos y catas
              </h2>
              <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                Un lugar en Modelia para aprender sobre café, vivir experiencias guiadas y hacer
                pausa. Explora el calendario rápido de encuentros o agenda una cata.
              </p>

              <Link
                href={ROUTES.gratitud.espacio}
                className="group block rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#F6F5F0] hover:border-[#34483C] transition-colors"
              >
                <div className="relative aspect-[16/9] w-full bg-[#ECEAE2] overflow-hidden">
                  <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                    <Image
                      src={ASSETS.photos.barraOrigamiWide}
                      alt="Barra real de Gratitud Coffee en Modelia con métodos filtrados Origami"
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <span className="oryzo-label text-xs text-[#222220] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                    Recorrer el espacio en Modelia
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#34483C]" strokeWidth={1.5} aria-hidden="true" />
                </div>
              </Link>

              <div>
                <Link
                  href={ROUTES.gratitud.agenda}
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Abrir calendario rápido y agenda
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-[18px]">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
                {agendaPreview.map((ev) => (
                  <Link
                    key={ev.id}
                    href={`${ROUTES.gratitud.agenda}?evento=${ev.id}`}
                    data-gsap-reveal
                    className="group rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] overflow-hidden flex flex-col justify-between hover:border-[#34483C] transition-colors"
                  >
                    <div className="relative aspect-[16/10] w-full bg-[#ECEAE2] overflow-hidden">
                      {ev.imagePath && (
                        <Image
                          src={ev.imagePath}
                          alt={ev.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <div className="absolute top-3 left-3 rounded-[8px] bg-white/95 border border-[#D6D1C7] px-2.5 py-1 text-center">
                        <span className="font-data text-sm font-semibold text-[#222220] block leading-none">
                          {ev.dateShortDay}
                        </span>
                        <span className="oryzo-label text-[9px] text-[#C24600] block mt-0.5">
                          {ev.dateShortMonth}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <p className="oryzo-label text-[10px] text-[#C24600]">{ev.dateTimeLabel}</p>
                        <h3 className="oryzo-heading-sm text-base text-[#222220] group-hover:text-[#34483C] transition-colors">
                          {ev.title}
                        </h3>
                        <p className="oryzo-body text-xs text-[#5A5A56] line-clamp-2">
                          {ev.description}
                        </p>
                      </div>
                      <p className="oryzo-label text-[10px] text-[#222220]/80 pt-2 border-t border-dashed border-[#D6D1C7]">
                        Organiza: {ev.organizerLabel}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. ATENCIÓN A EMPRESAS + VÍNCULO CON ALMAS EN GRATITUD */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-20 bg-[#F6F5F0]">
          <div className="grid lg:grid-cols-12 gap-[18px] items-stretch">
              <div
                data-gsap-reveal
                className="lg:col-span-7 rounded-[12px] border border-dashed border-[#D6D1C7] bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-3">
                    <span className="oryzo-label text-xs text-[#C24600] block">
                      Institucional y regalos
                    </span>
                    <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#222220]">
                      Atención a empresas y venta institucional
                    </h2>
                    <p className="oryzo-body text-sm sm:text-base text-[#5A5A56] max-w-xl">
                      Regalos corporativos, experiencias de cata privadas y café de especialidad para
                      equipos y oficinas bajo cotización a medida.
                    </p>
                  </div>
                  <HolisticPlate className="p-4 shrink-0 self-start">
                    <TastingModalityIllustration modalityId="empresa" className="w-20 h-20" />
                  </HolisticPlate>
                </div>
                <div>
                  <Link
                    href={ROUTES.gratitud.catas}
                    className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3 text-xs whitespace-nowrap"
                  >
                    Conocer soluciones para empresas
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                data-gsap-reveal
                data-gsap-delay="0.08"
                className="lg:col-span-5 rounded-[12px] border border-dashed border-[#FF6100]/40 bg-[#FFF7F1] p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div data-gsap-spin className="inline-flex">
                      <RadiantSunMotif className="w-7 h-7 text-[#FF6100]" />
                    </div>
                    <span className="oryzo-label text-xs text-[#C24600]">Proyecto hermano</span>
                  </div>
                  <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#29251F]">
                    Almas en Gratitud
                  </h2>
                  <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                    El proyecto de acompañamiento espiritual de Felipe Trujillo. Algunas experiencias
                    se realizan en nuestro espacio de Modelia, con agenda e identidad independientes.
                  </p>
                </div>
                <div>
                  <Link
                    href={ROUTES.almas.home}
                    className="oryzo-label inline-flex items-center gap-2 text-xs text-[#C24600] border-b border-[#FF6100]/70 pb-1 hover:text-[#29251F] transition-colors"
                  >
                    Visitar Almas en Gratitud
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
