import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function SpaceView() {
  const realEnvironments = [
    {
      src: ASSETS.photos.estanteriaPosters,
      alt: 'Pared amarilla de Gratitud Coffee con láminas de humectación y extracción, vitrina de cafés y mesa',
      position: 'object-top',
      kicker: 'Educación y vitrina',
      title: 'Pared de extracción y empaques',
      desc: 'Guías visuales de humectación y extracción junto a la vitrina de cafés y objetos de ritual.',
      artSrc: ASSETS.editorial.catasBotanicalBranch,
    },
    {
      src: ASSETS.photos.puertaMesas,
      alt: 'Mesas redondas de Gratitud Coffee frente a la puerta plegable hacia la sala interior',
      position: 'object-center',
      kicker: 'Zona de encuentro',
      title: 'Mesas para conversar con calma',
      desc: 'Ambiente luminoso con vegetación interior y acceso directo a la sala reservada para encuentros.',
      artSrc: ASSETS.editorial.heroSolarCoffeePhi,
    },
    {
      src: ASSETS.photos.rinconTarotVertical,
      alt: 'Rincón contemplativo del local con láminas de Tarot de Marsella, sillón gris y figura de Buda',
      position: 'object-top',
      kicker: 'Sala de experiencias',
      title: 'Rincón contemplativo y arcanos',
      desc: 'Área tranquila dispuesta para lecturas, conversaciones simbólicas y encuentros de Almas en Gratitud.',
      artSrc: ASSETS.editorial.lineartAgendaTarot,
    },
  ];

  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        {/* HERO DEL ESPACIO REAL EN MODELIA */}
        <EditorialSection tone="paper" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker>Modelia, Bogotá · Casa anfitriona</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Un lugar para hacer pausa"
                accent="y compartir saberes"
                accentStyle="italic"
                accentColorClass="text-[#C24600]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E] max-w-xl">
                Gratitud Coffee nace como un punto de encuentro en Modelia donde el café de
                especialidad convive con la conversación tranquila, la escucha y los rituales
                organizados junto a Almas en Gratitud.
              </p>

              <div className="rounded-[16px] border border-[#DDD8CE] bg-white p-5 sm:p-6 space-y-3 max-w-xl">
                <p className="flex items-start gap-2.5 text-sm">
                  <MapPin className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="editorial-body text-sm text-[#56554E]">
                    <span className="font-semibold text-[#20201D] mr-1.5">Ubicación:</span>
                    Modelia, Bogotá · Escríbenos para conocer la ubicación exacta
                  </span>
                </p>
                <div className="border-t border-[#DDD8CE]" />
                <p className="flex items-start gap-2.5 text-sm">
                  <Clock className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="editorial-body text-sm text-[#56554E]">
                    <span className="font-semibold text-[#20201D] mr-1.5">Horarios de atención:</span>
                    Pendientes de confirmar
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden border border-[#DDD8CE] bg-[#EFECE3]">
                <div data-gsap-parallax="14" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.photos.barraOrigamiWide}
                    alt="Barra real de Gratitud Coffee en Modelia con métodos Origami, tubos monodosis, curva de tueste y máquina de espresso"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <p className="text-xs text-[#56554E]">
                Fotografía real de la barra de especialidad, métodos Origami y ventana de tueste en Modelia.
              </p>
            </div>
          </div>
        </EditorialSection>

        {/* RECORRIDO FOTOGRÁFICO DE 3 AMBIENTES REALES */}
        <EditorialSection tone="white" containerClassName="py-16 lg:py-20">
          <div className="space-y-8">
            <div data-gsap-reveal className="max-w-2xl space-y-2">
              <SectionKicker>Recorrido fotográfico real</SectionKicker>
              <EditorialHeadline
                size="section"
                before="Ambientes entre barra,"
                accent="vitrina y pausa"
                accentStyle="italic"
                accentColorClass="text-[#0D3A52]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {realEnvironments.map((photo, idx) => (
                <article
                  key={photo.src}
                  data-gsap-reveal
                  data-gsap-delay={`${idx * 0.08}`}
                  className="rounded-[16px] border border-[#DDD8CE] bg-[#F8F7F2] overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full bg-[#EFECE3] overflow-hidden">
                    <div data-gsap-parallax="10" className="absolute inset-0 scale-110">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 440px"
                        className={`object-cover ${photo.position}`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div className="p-6 space-y-3 flex-1 border-t border-[#DDD8CE] bg-white">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C24600]">
                        {photo.kicker}
                      </p>
                      <div className="relative w-20 h-20 rounded-[12px] bg-[#FAF7F2] border border-[#DDD8CE] p-1.5 shrink-0">
                        <Image
                          src={photo.artSrc}
                          alt=""
                          fill
                          loading="eager"
                          sizes="80px"
                          className="object-contain p-1 engraving-knockout"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                    <h3 className="editorial-subheading text-lg text-[#20201D]">{photo.title}</h3>
                    <p className="editorial-body text-sm text-[#56554E]">{photo.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </EditorialSection>

        {/* SALÓN COMPARTIDO Y CONVIVENCIA DE MARCAS */}
        <EditorialSection tone="paper" borderBottom={false} containerClassName="py-16 lg:py-20">
          <div className="mb-10">
            <CelestialDivider symbol="orbit" />
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            <div
              data-gsap-reveal
              className="md:col-span-6 rounded-[16px] border border-[#DDD8CE] bg-white overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-[#EFECE3] overflow-hidden">
                <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                  <Image
                    src={ASSETS.photos.salaHolisticaWide}
                    alt="Vista amplia del salón de experiencias con mural de tarot, mesas de café, cuenco tibetano y libros"
                    fill
                    sizes="(max-width: 768px) 100vw, 680px"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="p-6 space-y-1.5 border-t border-[#DDD8CE]">
                <h3 className="editorial-subheading text-lg text-[#20201D]">
                  Salón compartido de encuentros y lectura
                </h3>
                <p className="editorial-body text-sm text-[#56554E]">
                  Mesa, libros, cuenco tibetano y mural simbólico en el espacio físico de Modelia.
                </p>
              </div>
            </div>

            <div
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="md:col-span-6 rounded-[16px] border border-[#DDD8CE] bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <SectionKicker>Convivencia entre dos marcas</SectionKicker>
                  <div className="relative w-24 h-24 rounded-[14px] bg-[#FAF7F2] border border-[#DDD8CE] p-2 shrink-0">
                    <Image
                      src={ASSETS.editorial.almasSanacionLotusTarot}
                      alt=""
                      fill
                      loading="eager"
                      sizes="96px"
                      className="object-contain p-1 engraving-knockout"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <EditorialHeadline
                  size="card"
                  before="Café cotidiano y encuentros de"
                  accent="Almas en Gratitud"
                  accentStyle="italic"
                  accentColorClass="text-[#856632]"
                />
                <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                  Gratitud Coffee funciona como espacio anfitrión y tienda de café de especialidad.
                  Cuando Almas en Gratitud convoca rituales o encuentros en esta sala, la agenda
                  indica explícitamente qué marca organiza y cuál es el lugar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-[#DDD8CE]">
                <Link
                  href={ROUTES.gratitud.agenda}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#C24600] hover:border-[#C24600] transition-colors"
                >
                  Consultar agenda del espacio
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera consultar horarios y dirección confirmada del espacio Gratitud Coffee en Modelia.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  Consultar visita por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
