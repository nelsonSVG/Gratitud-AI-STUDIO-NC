import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { CoffeeRitualSunMotif } from '@/components/almas/SacredGeometry';
import {
  AlmasServiceIllustration,
  CoffeeSunMandalaArt,
  HolisticPlate,
  SpaceSanctuaryArt,
} from '@/components/shared/HolisticLineArt';

export function SpaceView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F6F5F0] text-[#222220]">
        {/* HERO LUMINOSO DEL ESPACIO REAL */}
        <section className="relative bg-white border-b border-dashed border-[#D6D1C7]">
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center absolute right-3 top-1/2 -translate-y-1/2 z-10 select-none [writing-mode:vertical-rl]"
          >
            <span className="oryzo-label text-[10px] tracking-[0.2em] text-[#5A5A56] whitespace-nowrap">
              ESPACIO · MODELIA
            </span>
          </div>

          <div className="w-full px-5 sm:px-8 lg:px-14 py-12 lg:py-16 grid lg:grid-cols-12 gap-[18px] items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <HolisticPlate className="p-2 rounded-[10px]">
                  <CoffeeRitualSunMotif className="w-7 h-7 text-[#FF6100]" />
                </HolisticPlate>
                <p className="oryzo-label text-xs text-[#C24600]">
                  Modelia, Bogotá · Gratitud Coffee
                </p>
              </div>

              <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.4rem] text-[#222220] text-balance">
                Un espacio para hacer pausa y compartir saberes
              </h1>

              <p className="oryzo-body-lead text-base sm:text-xl text-[#5A5A56] max-w-xl">
                Gratitud Coffee nace como un punto de encuentro en Modelia donde el café de
                especialidad convive con la conversación tranquila, la escucha y experiencias
                organizadas junto a Almas en Gratitud.
              </p>

              <div className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] p-6 space-y-3 max-w-xl">
                <p className="flex items-start gap-2.5 text-sm">
                  <MapPin className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="oryzo-body text-sm text-[#5A5A56]">
                    <span className="oryzo-label text-xs text-[#222220] mr-2">Ubicación:</span>
                    Modelia, Bogotá · Escríbenos para conocer la ubicación exacta
                  </span>
                </p>
                <div className="border-t border-dashed border-[#D6D1C7]" />
                <p className="flex items-start gap-2.5 text-sm">
                  <Clock className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="oryzo-body text-sm text-[#5A5A56]">
                    <span className="oryzo-label text-xs text-[#222220] mr-2">Horarios de atención:</span>
                    Pendientes de confirmar
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden border border-dashed border-[#D6D1C7] bg-[#ECEAE2]">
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
              <p className="oryzo-legal text-[10px] text-[#5A5A56]">
                Fotografía real de la barra de especialidad, métodos Origami y ventana de tueste en Modelia.
              </p>
            </div>
          </div>
        </section>

        {/* RECORRIDO FOTOGRÁFICO DE 3 AMBIENTES REALES */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 border-b border-dashed border-[#D6D1C7] bg-[#F6F5F0]">
          <div className="space-y-8">
            <div data-gsap-reveal className="max-w-2xl space-y-2">
              <p className="oryzo-label text-xs text-[#C24600]">Recorrido por el lugar</p>
              <h2 className="oryzo-heading text-3xl sm:text-[2.35rem] text-[#222220] text-balance">
                Ambientes reales entre barra, vitrina y pausa
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px] items-stretch">
              {[
                {
                  src: ASSETS.photos.estanteriaPosters,
                  alt: 'Pared amarilla de Gratitud Coffee con láminas de humectación y extracción, vitrina de cafés y mesa',
                  position: 'object-top',
                  kicker: 'Gratitud Coffee · Educación y vitrina',
                  title: 'Pared de extracción y empaques',
                  desc: 'Guías visuales de humectación y extracción junto a la vitrina de cafés y objetos de ritual.',
                  art: <SpaceSanctuaryArt className="w-12 h-12" />,
                },
                {
                  src: ASSETS.photos.puertaMesas,
                  alt: 'Mesas redondas de Gratitud Coffee frente a la puerta plegable hacia la sala interior',
                  position: 'object-center',
                  kicker: 'Gratitud Coffee · Zona de encuentro',
                  title: 'Mesas para conversar con calma',
                  desc: 'Un ambiente luminoso con vegetación interior y acceso directo a la sala reservada para encuentros.',
                  art: <CoffeeSunMandalaArt className="w-12 h-12" />,
                },
                {
                  src: ASSETS.photos.rinconTarotVertical,
                  alt: 'Rincón contemplativo del local con láminas de Tarot de Marsella, sillón gris y figura de Buda',
                  position: 'object-top',
                  kicker: 'Almas en Gratitud · Sala de experiencias',
                  title: 'Rincón contemplativo y arcanos',
                  desc: 'Área tranquila dispuesta para lecturas, conversaciones simbólicas y encuentros de Almas en Gratitud.',
                  art: <AlmasServiceIllustration motifId="tarot" className="w-12 h-12" />,
                },
              ].map((photo, idx) => (
                <article
                  key={photo.src}
                  data-gsap-reveal
                  data-gsap-delay={`${idx * 0.08}`}
                  className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full bg-[#ECEAE2] overflow-hidden">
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
                  <div className="p-6 space-y-2.5 flex-1 border-t border-dashed border-[#D6D1C7]">
                    <div className="flex items-center justify-between gap-3">
                      <p className="oryzo-label text-[11px] text-[#C24600]">{photo.kicker}</p>
                      <div className="rounded-[10px] bg-[#FFF7F1] border border-dashed border-[#FF6100]/30 p-1.5 shrink-0">
                        {photo.art}
                      </div>
                    </div>
                    <h3 className="oryzo-heading-sm text-lg text-[#222220]">{photo.title}</h3>
                    <p className="oryzo-body text-sm text-[#5A5A56]">{photo.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SALÓN COMPARTIDO Y CONVIVENCIA DE MARCAS */}
        <section className="w-full px-5 sm:px-8 lg:px-12 py-16 bg-white">
          <div className="grid md:grid-cols-12 gap-[18px] items-stretch">
            <div
              data-gsap-reveal
              className="md:col-span-6 rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-[#ECEAE2] overflow-hidden">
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
              <div className="p-6 space-y-1.5 border-t border-dashed border-[#D6D1C7]">
                <h3 className="oryzo-heading-sm text-lg text-[#222220]">
                  Salón compartido de encuentros y lectura
                </h3>
                <p className="oryzo-body text-sm text-[#5A5A56]">
                  Mesa, libros, cuenco tibetano y mural simbólico en el espacio físico de Modelia.
                </p>
              </div>
            </div>

            <div
              data-gsap-reveal
              data-gsap-delay="0.08"
              className="md:col-span-6 rounded-[12px] border border-dashed border-[#D6D1C7] bg-[#F6F5F0] p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="oryzo-label text-xs text-[#C24600]">Convivencia entre dos marcas</p>
                  <HolisticPlate className="p-3 shrink-0">
                    <SpaceSanctuaryArt className="w-16 h-16" />
                  </HolisticPlate>
                </div>
                <h2 className="oryzo-heading-sm text-2xl sm:text-3xl text-[#222220] text-balance">
                  Café cotidiano y actividades de Almas en Gratitud
                </h2>
                <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                  Gratitud Coffee funciona como espacio anfitrión y tienda de café de especialidad.
                  Cuando Almas en Gratitud convoca rituales o encuentros en esta sala, la agenda
                  indica explícitamente qué marca organiza y cuál es el lugar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-[18px] pt-4 border-t border-dashed border-[#D6D1C7]">
                <Link
                  href={ROUTES.gratitud.agenda}
                  className="oryzo-label inline-flex items-center gap-2 text-xs text-[#C24600] border-b border-[#FF6100]/60 pb-1 hover:text-[#222220] hover:border-[#222220] transition-colors"
                >
                  Consultar agenda del espacio
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola, quisiera consultar horarios y dirección confirmada del espacio Gratitud Coffee en Modelia.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-3 text-xs whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Consultar visita por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
