'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Globe, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { VISUAL_PHOTOS } from '@/lib/visual-assets';
import { useCatalogStore } from '@/lib/catalog-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { MEDITATION_KIT, SHARED_EVENTS, TASTING_MODALITIES } from '@/lib/data/shared';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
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
        {/* 1. HERO SPLIT — ATLAS DE SÍMBOLOS & RITUAL CONSCIENTE */}
        <EditorialSection tone="paper" containerClassName="py-12 sm:py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker>
                Modelia, Bogotá · Café de especialidad y ritual diario
              </SectionKicker>

              <EditorialHeadline
                as="h1"
                size="hero"
                before="Cada taza es una pausa"
                accent="para encontrarnos"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
                className="text-[#20201D]"
              />

              <p className="editorial-lead text-lg sm:text-xl text-[#56554E] max-w-[50ch]">
                Microlotes colombianos de fermentación cuidada, tostión de precisión y un refugio
                sereno en Modelia para quienes eligen el grano, la técnica de molienda y la calma
                como parte de su práctica cotidiana.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={ROUTES.gratitud.cafes}
                  className="oryzo-pill-cta inline-flex items-center gap-2.5 px-7 py-3.5 text-sm whitespace-nowrap"
                >
                  Explorar los {publicCoffees.length} cafés
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <Link
                  href={ROUTES.gratitud.catas}
                  className="oryzo-ghost-btn inline-flex items-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  Vivir una cata guiada
                </Link>
              </div>

              <div className="pt-4 border-t border-[#DDD8CE] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#56554E]">
                <span>18 microlotes documentados</span>
                <span aria-hidden="true">·</span>
                <span>En grano o molido según tu método</span>
                <span aria-hidden="true">·</span>
                <span>Atención directa con Felipe en WhatsApp</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[540px]">
                <VisualArtwork
                  name="buddhaCoffee"
                  priority
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 2. COLECCIÓN DESTACADA DE CAFÉS (MOCKUPS OFICIALES INTACTOS + ENLACE A PDP) */}
        <EditorialSection tone="white" ariaLabelledBy="home-coffees" containerClassName="py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <SectionKicker>Cosechas colombianas · En grano o molido</SectionKicker>
              <EditorialHeadline
                id="home-coffees"
                size="section"
                before="Selección de origen"
                accent="con carácter propio"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-body text-base text-[#56554E]">
                Cada referencia permite elegir grano entero o molienda exacta para Espresso, V60,
                Origami, Moka, AeroPress, Prensa Francesa o Cold Brew antes de confirmar tu pedido.
              </p>
            </div>
            <Link
              href={ROUTES.gratitud.cafes}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/40 pb-1 hover:text-[#C24600] hover:border-[#C24600] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              Ver catálogo completo ({publicCoffees.length})
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C24600]">
                    {coffee.edition || 'Especialidad'} · {coffee.presentation}
                  </p>
                  <h3 className="editorial-subheading text-lg text-[#20201D] group-hover:text-[#C24600] transition-colors">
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
                accentColorClass="text-[#FF8A42]"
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
                    <p className="editorial-subheading text-base text-white group-hover:text-[#FF8A42] transition-colors">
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

            <div className="lg:col-span-6">
              <div className="grid sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7">
                  <div className="relative aspect-square w-full rounded-[18px] overflow-hidden border border-white/20 bg-[#092A3C]">
                    <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                      <Image
                        src={ASSETS.editorial.photoCatasPour}
                        alt="Vertido con tetera cuello de ganso sobre dripper Origami de cerámica en barra de madera"
                        fill
                        sizes="(max-width: 1024px) 100vw, 460px"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>

                {/* Ilustración line-art en blanco directo sobre azul petróleo #0D3A52 */}
                <div className="sm:col-span-5 flex flex-col items-center text-center sm:text-left sm:items-start gap-3">
                  <VisualArtwork
                    name="catasCuppingWhite"
                    variant="white"
                    className="w-48 sm:w-full max-w-[260px]"
                  />
                  <p className="text-xs font-medium text-[#DFEAEE] leading-relaxed">
                    Catas personales, regalos, familias y mesas privadas para equipos.
                  </p>
                </div>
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
                <figcaption className="text-xs text-[#56554E] flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C24600]" strokeWidth={1.6} aria-hidden="true" />
                  Barra Origami, luz natural y una sala tranquila para encontrarnos en Modelia, Bogotá.
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <SectionKicker>Punto de encuentro físico · Modelia, Bogotá</SectionKicker>
              <EditorialHeadline
                id="home-venue"
                size="section"
                before="Un lugar para hacer pausa"
                accent="y conversar sin prisa"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-body text-base sm:text-lg text-[#56554E] max-w-[50ch]">
                Entre métodos Origami, lecturas de extracción y una sala reservada para encuentros
                holísticos, Gratitud Coffee abre sus puertas en Modelia para quienes buscan un refugio
                real lejos del ruido urbano.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  href={ROUTES.gratitud.espacio}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#C24600] hover:border-[#C24600] transition-colors"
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
                  className="text-sm font-semibold text-[#C24600] hover:underline underline-offset-4"
                >
                  Consultar horarios por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 5. MEDITATION KIT — TITULAR SANS + ITALIC UNIFICADO + ILUSTRACIÓN LINE-ART AMPLIA + FOTO */}
        <EditorialSection tone="white" ariaLabelledBy="home-kit" containerClassName="py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <SectionKicker>Edición ritual de 7 elementos</SectionKicker>
              <EditorialHeadline
                id="home-kit"
                size="section"
                before="Meditation Kit:"
                accent="despierta en presencia"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-body text-base sm:text-lg text-[#56554E]">
                Diseñado para quienes convierten los primeros veinte minutos del día en un altar
                personal: café de especialidad 250 g, salvia blanca, palo santo, cuenco artesanal de
                cerámica, vial sensorial, incienso y guía con meditación en audio vía QR.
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
                  className="text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#C24600] transition-colors"
                >
                  Ver ficha de producto
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6">
                <div className="relative aspect-square w-full rounded-[16px] overflow-hidden border border-[#DDD8CE] bg-[#EFECE3]">
                  <Image
                    src={ASSETS.editorial.photoMeditationKit}
                    alt="Taza de cerámica artesanal, granos de café, salvia blanca, palo santo, cuarzo y libreta bajo luz natural de mañana"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="sm:col-span-6 flex justify-center">
                <div className="relative w-72 sm:w-full max-w-[320px] aspect-square">
                  <Image
                    src={ASSETS.editorial.lineartMeditationLarge}
                    alt="Ilustración line art de meditación rodeada por rayos solares, luna creciente y hojas de cafeto"
                    fill
                    loading="eager"
                    sizes="320px"
                    className="object-contain engraving-knockout"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 6. AGENDA Y EXPERIENCIAS — ILUSTRACIÓN TAROT SOL & LUNA + LISTADO LIMPIO */}
        <EditorialSection tone="paper" ariaLabelledBy="home-agenda" containerClassName="py-16 lg:py-24">
          <CelestialDivider symbol="sun-moon" />
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-10">
            <div className="lg:col-span-5 space-y-5">
              <SectionKicker>Encuentros y rituales en el espacio</SectionKicker>
              <EditorialHeadline
                id="home-agenda"
                size="section"
                before="Agenda de"
                accent="ciclos y encuentros"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-body text-base text-[#56554E]">
                Calendario compartido entre catas de Gratitud Coffee y rituales guiados por Almas
                en Gratitud, indicando con claridad quién organiza cada encuentro.
              </p>
              <div className="relative aspect-[4/3] w-full max-w-[360px]">
                <Image
                  src={ASSETS.editorial.lineartAgendaTarot}
                  alt="Grabado naranja con cartas del Sol y la Luna, órbitas punteadas y taza de café entre ramas"
                  fill
                  loading="eager"
                  sizes="360px"
                  className="object-contain engraving-knockout"
                  referrerPolicy="no-referrer"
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
                      <p className="font-data text-2xl font-bold text-[#C24600] leading-none">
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
                      <h3 className="editorial-subheading text-xl text-[#20201D] group-hover:text-[#C24600] transition-colors">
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
              <SectionKicker>Empresas y solicitudes internacionales</SectionKicker>
              <EditorialHeadline
                size="card"
                before="Regalos corporativos y café"
                accent="a la medida de tu equipo"
                accentStyle="italic"
                accentColorClass="text-[#0D3A52]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-[48ch]">
                Diseñamos catas privadas, lotes en grano o molido para oficinas y cotizaciones
                institucionales o consultas del exterior bajo atención directa.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera solicitar una cotización para pedido institucional, regalo corporativo o consulta internacional.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#C24600] hover:underline underline-offset-4"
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
                accent="filosofía, tarot y presencia"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-[48ch]">
                El espacio de acompañamiento espiritual de Felipe Trujillo (teólogo y filósofo):
                sesiones individuales, constelaciones, el programa en vivo Magia I y rituales de ciclo.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  href={ROUTES.almas.home}
                  prefetch={false}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#20201D] border-b border-[#856632]/50 pb-1 hover:text-[#856632] transition-colors"
                >
                  Visitar Almas en Gratitud
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quiero consultar sobre una sesión en Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#56554E] hover:text-[#C24600]"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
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
