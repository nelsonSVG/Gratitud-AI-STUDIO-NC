'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Globe, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { VISUAL_PHOTOS } from '@/lib/visual-assets';
import { useCatalogStore } from '@/lib/catalog-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { MEDITATION_KIT, SHARED_EVENTS, TASTING_MODALITIES, VENUE_HOURS } from '@/lib/data/shared';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { RitualVideoBand } from '@/components/gratitud/RitualVideoBand';
import { RitualVideoMedia } from '@/components/gratitud/RitualVideoMedia';
import { HomeKitNavidadSection } from '@/components/gratitud/HomeKitNavidadSection';

const VIDEO_IN_HERO = true;
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function GratitudHomeView() {
  const { publicCoffees, labelDrafts } = useCatalogStore();
  const featuredCoffees = [
    'samsara-ombligon',
    'ancestros-blend',
    'papayo-hidrohoney',
    'competencia-geisha',
  ]
    .map((id) => publicCoffees.find((coffee) => coffee.id === id))
    .filter((coffee): coffee is NonNullable<typeof coffee> => Boolean(coffee));

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        {VIDEO_IN_HERO ? (
          /* HERO CINEMATOGRÁFICO CON VIDEO DE FONDO */
          <section aria-label="Gratitud Coffee" className="relative isolate overflow-hidden bg-[#20201D]">
            <RitualVideoMedia />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/42 to-black/15"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-multiply bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.4)_100%)]"
            />

            <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-18 lg:py-24">
              {/* Phi en móvil y tablet: arriba y centrado */}
              <div className="flex justify-center lg:hidden mb-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ASSETS.logos.simbolo}
                  alt="Símbolo Phi de Gratitud Coffee"
                  className="h-auto w-[120px] sm:w-[150px] drop-shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
                />
              </div>

              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 max-w-2xl space-y-6 text-center lg:text-left mx-auto lg:mx-0">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#FF6100]">
                    Specialty Coffee | Ancestral | Holistic
                  </p>

                  <h1 className="editorial-display text-[2.35rem] sm:text-[3.4rem] lg:text-[4.25rem] text-white">
                    Cada taza es{' '}
                    <span className="editorial-italic font-normal text-[#FF6100]">un ritual</span>
                  </h1>

                  <p className="editorial-lead text-lg sm:text-xl text-white/85 max-w-[46ch] mx-auto lg:mx-0">
                    Café de ultra especialidad y de competencia, donde la excelencia del grano, la
                    precisión de cada preparación y la experiencia sensorial se encuentran en un mismo
                    espacio.
                  </p>

                  <p className="editorial-italic text-2xl sm:text-3xl text-[#FF6100]">
                    Todo es energía
                  </p>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                    <Link
                      href={ROUTES.gratitud.cafes}
                      className="oryzo-pill-cta inline-flex items-center gap-2.5 px-7 py-3.5 text-sm whitespace-nowrap"
                    >
                      Explorar nuestros cafés
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    </Link>
                    <Link
                      href={ROUTES.gratitud.catas}
                      className="inline-flex items-center gap-2 rounded-full border border-white/45 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/10"
                    >
                      Vivir una cata guiada
                    </Link>
                  </div>

                  <div className="pt-4 border-t border-white/20 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-white/70">
                    <span>Microlotes documentados</span>
                    <span aria-hidden="true">·</span>
                    <span>En grano o molido según tu método</span>
                    <span aria-hidden="true">·</span>
                    <span>Atención directa con Felipe en WhatsApp</span>
                  </div>
                </div>

                <div className="hidden lg:flex lg:col-span-6 justify-end">
                  <div className="relative flex w-full max-w-[420px] items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,97,0,0.16),transparent_65%)] blur-2xl"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ASSETS.logos.simbolo}
                      alt="Símbolo Phi de Gratitud Coffee"
                      className="relative h-auto w-[220px] lg:w-[280px] drop-shadow-[0_18px_50px_rgba(0,0,0,0.55)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <EditorialSection tone="paper" containerClassName="py-10 sm:py-14 lg:py-16">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-6">
                <SectionKicker>
                  Specialty Coffee | Ancestral | Holistic
                </SectionKicker>

                <EditorialHeadline
                  as="h1"
                  size="hero"
                  before="Cada taza es"
                  accent="un ritual"
                  accentStyle="italic"
                  accentColorClass="text-[#FF6100]"
                  className="text-[#20201D]"
                />

                <p className="editorial-lead text-lg sm:text-xl text-[#56554E] max-w-[46ch]">
                  Café de ultra especialidad y de competencia, donde la excelencia del grano, la
                  precisión de cada preparación y la experiencia sensorial se encuentran en un mismo
                  espacio.
                </p>

                <p className="editorial-italic text-2xl sm:text-3xl text-[#FF6100] pt-1">
                  Todo es energía
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href={ROUTES.gratitud.cafes}
                    className="oryzo-pill-cta inline-flex items-center gap-2.5 px-7 py-3.5 text-sm whitespace-nowrap"
                  >
                    Explorar nuestros cafés
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                  <Link
                    href={ROUTES.gratitud.catas}
                    className="oryzo-ghost-btn inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                  >
                    Vivir una cata guiada
                  </Link>
                </div>

                <div className="pt-4 border-t border-[#DDD8CE] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#56554E]">
                  <span>Microlotes documentados</span>
                  <span aria-hidden="true">·</span>
                  <span>En grano o molido según tu método</span>
                  <span aria-hidden="true">·</span>
                  <span>Atención directa con Felipe en WhatsApp</span>
                </div>
              </div>

              <div className="lg:col-span-7 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[660px]">
                  <VisualArtwork
                    name="buddhaCoffee"
                    priority
                    expandable={false}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </EditorialSection>
        )}

        {/* OFERTA DE TEMPORADA: KIT ESPRESSO VIAJERO */}
        <HomeKitNavidadSection />

        {/* MANIFIESTO: ILUSTRACIÓN DEL BUDA EN NARANJA */}
        <EditorialSection tone="paper" ariaLabelledBy="home-manifesto" containerClassName="py-12 lg:py-16">
          <div className="text-center">
            <SectionKicker>Specialty Coffee | Ancestral | Holistic</SectionKicker>
          </div>

          <div className="mt-8 grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Columna izquierda: texto evocador */}
            <div className="lg:col-span-3 order-2 lg:order-1 lg:text-right">
              <p
                id="home-manifesto"
                className="editorial-italic text-xl sm:text-2xl leading-snug text-[#20201D]"
              >
                Un café de ultra especialidad que se encuentra con los saberes
                ancestrales, la conciencia y la energía.
              </p>
              <div className="mt-5 hidden lg:block h-px w-16 bg-[#FF6100]/60 ml-auto" aria-hidden="true" />
            </div>

            {/* Centro: ilustración protagonista */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
              <div className="w-[300px] sm:w-[420px] lg:w-full max-w-[600px]">
                <VisualArtwork name="buddhaCoffee" expandable={false} className="w-full" />
              </div>
            </div>

            {/* Columna derecha: los tres pilares */}
            <div className="lg:col-span-3 order-3 space-y-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FF6100]">
                  Café de especialidad
                </p>
                <p className="text-sm text-[#56554E]">
                  Ultra especialidad y de competencia.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FF6100]">
                  Saberes ancestrales
                </p>
                <p className="text-sm text-[#56554E]">
                  Tradiciones, rituales y conexión con lo ancestral.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FF6100]">
                  Conciencia
                </p>
                <p className="text-sm text-[#56554E]">
                  Espiritualidad, interioridad y experiencias integrales.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href={ROUTES.gratitud.cafes}
              className="oryzo-ghost-btn inline-flex items-center gap-2 px-6 py-3 text-sm whitespace-nowrap"
            >
              Explorar los cafés disponibles
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </EditorialSection>

        {/* 2. COLECCIÓN DESTACADA DE CAFÉS (MOCKUPS OFICIALES INTACTOS + ENLACE A PDP) */}
        <EditorialSection tone="white" ariaLabelledBy="home-coffees" containerClassName="py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <SectionKicker>Cafés con procesos diferenciados</SectionKicker>
              <EditorialHeadline
                id="home-coffees"
                size="section"
                before="Cafés con procesos"
                accent="diferenciados"
                accentStyle="italic"
                accentColorClass="text-[#FF6100]"
              />
              <p className="editorial-body text-base text-[#56554E]">
                Café de especialidad para tu casa.
              </p>
            </div>
            <Link
              href={ROUTES.gratitud.cafes}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/40 pb-1 hover:text-[#FF6100] hover:border-[#FF6100] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              Ver catálogo completo
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>

          <div data-reveal-group className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredCoffees.map((coffee) => (
              <Link
                key={coffee.id}
                href={ROUTES.gratitud.coffeePdp(coffee.id)}
                className="group block text-center space-y-3"
              >
                <div
                  data-gsap-bag
                  className="py-5 px-3 rounded-[16px] bg-[#F8F7F2] transition-transform duration-200 group-hover:-translate-y-1.5 flex items-center justify-center"
                >
                  <StudioBagMockup
                    labelConfig={labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es')}
                    finish={coffee.recommendedBag}
                    size="md"
                    className="w-full"
                  />
                </div>
                <div className="space-y-1 pt-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FF6100]">
                    {coffee.edition || 'Especialidad'} · {coffee.presentation}
                  </p>
                  <h3 className="editorial-subheading text-lg uppercase tracking-tight text-[#20201D] group-hover:text-[#FF6100] transition-colors">
                    {coffee.commercialName}
                  </h3>
                  <p className="text-xs text-[#56554E]">
                    {coffee.variety}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </EditorialSection>

        {/* BANDA CINEMATOGRÁFICA: solo cuando el video no está en el hero */}
        {!VIDEO_IN_HERO && <RitualVideoBand />}

        {/* 3. BANDA FOCAL AZUL PETRÓLEO DE BOLSA — CATAS GUIADAS */}
        <EditorialSection tone="petrol" ariaLabelledBy="home-tastings" containerClassName="py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker tone="dark">Experiencias sensoriales · Cuatro modalidades</SectionKicker>
              <EditorialHeadline
                id="home-tastings"
                size="section"
                before="Catas: una invitación"
                accent="a los sentidos"
                accentStyle="italic"
                accentColorClass="text-[#FF6100]"
                className="text-[#F8F7F2]"
              />
              <p className="editorial-lead text-lg text-[#DFEAEE] max-w-[50ch]">
                Entrena el paladar entre aromas florales, fermentaciones experimentales y métodos
                filtrados en una mesa compartida sin prisa.
              </p>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-2 border-t border-white/15">
                {TASTING_MODALITIES.map((mod) => (
                  <Link
                    key={mod.id}
                    href={ROUTES.gratitud.catas}
                    className="group block py-1"
                  >
                    <p className="editorial-subheading text-base text-white group-hover:text-[#FF6100] transition-colors">
                      {mod.title}
                    </p>
                    <p className="text-xs text-[#C6D9E2] mt-0.5 line-clamp-2">
                      {mod.audience}
                    </p>
                  </Link>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.gratitud.catas}
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  Configurar tu cata
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-center justify-center text-center gap-4">
              {/* Ilustración protagonista line-art en blanco directo sobre azul petróleo #0D3A52 */}
              <div className="w-full max-w-[520px]">
                <VisualArtwork
                  name="catasCuppingWhite"
                  variant="white"
                  expandable={false}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 4. EL ESPACIO EN MODELIA (FOTOGRAFÍA REAL + RITUAL COTIDIANO) */}
        <EditorialSection tone="paper" ariaLabelledBy="home-venue" containerClassName="py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <figure className="space-y-3">
                <div className="relative aspect-square w-full max-w-[520px] mx-auto lg:mx-0 rounded-[16px] overflow-hidden border border-[#DDD8CE] bg-[#EFECE3]">
                  <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                    <Image
                      src={VISUAL_PHOTOS.venue.src}
                      alt="Barra de Gratitud Coffee en Modelia, Bogotá, con métodos Origami y vitrina"
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </figure>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <SectionKicker>Tienda física, Modelia Bogotá</SectionKicker>
              <EditorialHeadline
                id="home-venue"
                size="section"
                before="Un lugar para hacer del café"
                accent="un ritual"
                accentStyle="italic"
                accentColorClass="text-[#FF6100]"
              />
              <p className="editorial-body text-base sm:text-lg text-[#56554E] max-w-[50ch]">
                Gratitud Coffee abre sus puertas en Modelia para quienes buscan un refugio real
                lejos del ruido urbano.
              </p>
              <p className="text-sm text-[#20201D]">
                Carrera 82 # 23D-23, Modelia, Bogotá, Colombia.
              </p>
              <dl className="grid gap-1 text-sm text-[#56554E]">
                {VENUE_HOURS.map((row) => (
                  <div key={row.days} className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-[#20201D]">{row.days}:</dt>
                    <dd>{row.hours}</dd>
                  </div>
                ))}
              </dl>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  href={ROUTES.gratitud.espacio}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#FF6100] hover:border-[#FF6100] transition-colors"
                >
                  Recorrer los ambientes del espacio
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera confirmar horarios y ubicación exacta del espacio en Modelia.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#FF6100] hover:underline underline-offset-4"
                >
                  Consultar horarios por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 5. MEDITATION KIT — EMBLEMA LINE-ART CENTRADO DE APERTURA + FOTOGRAFÍA PROTAGONISTA */}
        <EditorialSection tone="white" ariaLabelledBy="home-kit" containerClassName="py-16 lg:py-24">
          <div className="flex flex-col items-center text-center mb-12 space-y-4">
            <div className="w-52 sm:w-60 mx-auto">
              <VisualArtwork
                name="meditation"
                expandable={false}
                className="w-full"
              />
            </div>
            <SectionKicker>Edición ritual de 7 elementos</SectionKicker>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2
                id="home-kit"
                className="editorial-heading text-[1.95rem] sm:text-[2.65rem] lg:text-[3.15rem]"
              >
                <span className="editorial-italic font-normal text-[#FF6100]">Meditation</span> Kit
              </h2>
              <p className="editorial-body text-base sm:text-lg text-[#56554E] max-w-[48ch]">
                Una experiencia que integra café de especialidad, elementos rituales y prácticas
                meditativas. Incluye café de especialidad de 250 g, sahumerio de salvia blanca,
                resina de copal, palo santo, cuenco artesanal de cerámica, incienso y guía de
                meditación.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={ROUTES.gratitud.meditationKitLanding}
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  Conocer el Meditation Kit
                </Link>
                <Link
                  href={ROUTES.gratitud.meditationKitProduct}
                  className="text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#FF6100] transition-colors"
                >
                  Ver ficha de producto
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full max-w-[540px] mx-auto lg:ml-auto rounded-[18px] overflow-hidden border border-[#DDD8CE] bg-[#EFECE3]">
                <div data-gsap-parallax="10" className="absolute inset-0 scale-105">
                  <Image
                    src={ASSETS.editorial.photoMeditationKit}
                    alt="Taza de cerámica artesanal, granos de café, salvia blanca, palo santo, cuarzo y libreta bajo luz natural de mañana"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 6. AGENDA Y EXPERIENCIAS — ILUSTRACIÓN PROTAGONISTA TAROT SOL & LUNA + TAZA PHI */}
        <EditorialSection tone="paper" ariaLabelledBy="home-agenda" containerClassName="py-16 lg:py-24">
          <CelestialDivider symbol="sun-moon" />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-10">
            <div className="lg:col-span-5 space-y-5">
              <SectionKicker>Encuentros y rituales en Gratitud Coffee</SectionKicker>
              <EditorialHeadline
                id="home-agenda"
                size="section"
                before="Agenda de"
                accent="ciclos y encuentros"
                accentStyle="italic"
                accentColorClass="text-[#FF6100]"
              />
              <div className="w-full max-w-[460px] pt-1">
                <VisualArtwork
                  name="tarot"
                  expandable={false}
                  className="w-full"
                />
              </div>
              <div>
                <Link
                  href={ROUTES.gratitud.agenda}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-6 py-3 text-sm whitespace-nowrap"
                >
                  Abrir calendario completo
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DDD8CE] border-t border-b border-[#DDD8CE]">
              {SHARED_EVENTS.map((event) => (
                <Link
                  key={event.id}
                  href={`${ROUTES.gratitud.agenda}?evento=${event.id}`}
                  className="group py-6 flex items-center justify-between gap-6 transition-colors hover:bg-white/70 px-3 -mx-3 rounded-[12px]"
                >
                  <div className="flex items-start gap-5 min-w-0">
                    <div className="w-14 shrink-0 text-center pt-0.5">
                      <p className="font-data text-2xl font-bold text-[#FF6100] leading-none">
                        {event.dateShortDay}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#56554E] mt-1">
                        {event.dateShortMonth}
                      </p>
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#56554E]">
                        {event.organizerLabel} · {event.dateTimeLabel}
                      </p>
                      <h3 className="editorial-subheading text-xl text-[#20201D] group-hover:text-[#FF6100] transition-colors">
                        {event.title}
                      </h3>
                      <p className="editorial-body text-sm text-[#56554E] line-clamp-2">
                        {event.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-[#0D3A52] shrink-0 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </EditorialSection>

        {/* 7. SOLUCIONES INSTITUCIONALES & PUENTE A ALMAS EN GRATITUD */}
        <EditorialSection tone="white" borderBottom={false} containerClassName="py-16 lg:py-20">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-14 divide-y md:divide-y-0 md:divide-x divide-[#DDD8CE]">
            <div className="space-y-4">
              <EditorialHeadline
                size="card"
                before="Gratitud Coffee Corporativo"
                accentColorClass="text-[#0D3A52]"
              />
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera solicitar una cotización para pedido institucional, regalo corporativo o consulta internacional.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6100] hover:underline underline-offset-4"
                >
                  <Globe className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  Solicitar cotización con Felipe
                </a>
                <Link
                  href={ROUTES.gratitud.catas}
                  className="text-sm font-semibold text-[#20201D] hover:text-[#0D3A52]"
                >
                  Ver catas para equipos
                </Link>
              </div>
            </div>

            <div className="pt-8 md:pt-0 md:pl-14 space-y-4">
              <SectionKicker brand="almas">Proyecto hermano</SectionKicker>
              <EditorialHeadline
                size="card"
                before="Almas en Gratitud:"
                accent="Espacios para conectar contigo, sanarte y expandir tu conciencia"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={ROUTES.almas.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#20201D] border-b border-[#856632]/50 pb-1 hover:text-[#856632] transition-colors"
                >
                  Visitar Almas en Gratitud
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quiero consultar sobre una sesión en Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#56554E] hover:text-[#FF6100]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Escribir a Felipe
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
