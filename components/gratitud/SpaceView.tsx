import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

const ADDRESS = 'Carrera 82 # 23D-23, Modelia, Bogotá, Colombia';
const MAPS_DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=Carrera+82+%23+23D-23%2C+Modelia%2C+Bogot%C3%A1%2C+Colombia';
const WAZE_DIRECTIONS =
  'https://waze.com/ul?q=Carrera%2082%20%2323D-23%2C%20Modelia%2C%20Bogot%C3%A1&navigate=yes';
const MAPS_EMBED =
  'https://maps.google.com/maps?q=Carrera%2082%20%2323D-23%2C%20Modelia%2C%20Bogot%C3%A1&t=&z=16&ie=UTF8&iwloc=&output=embed';
const MAPS_REVIEWS =
  'https://www.google.com/maps/search/?api=1&query=Gratitud+Coffee+Modelia+Bogot%C3%A1';

const REAL_ENVIRONMENTS = [
  {
    src: ASSETS.photos.estanteriaPosters,
    alt: 'Pared amarilla de Gratitud Coffee con láminas de humectación y extracción, vitrina de cafés y mesa',
    position: 'object-top',
  },
  {
    src: ASSETS.photos.puertaMesas,
    alt: 'Mesas redondas de Gratitud Coffee frente a la puerta plegable hacia la sala interior',
    position: 'object-center',
  },
  {
    src: ASSETS.photos.rinconTarotVertical,
    alt: 'Rincón contemplativo del local con láminas de Tarot de Marsella, sillón gris y figura de Buda',
    position: 'object-top',
  },
];

export function SpaceView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#F8F7F2] text-[#20201D]">
        {/* HERO DEL ESPACIO REAL EN MODELIA */}
        <EditorialSection tone="paper" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionKicker>Gratitud Coffee · Modelia, Bogotá</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Un lugar para hacer del café un ritual y compartir saberes"
                accentColorClass="text-[#FF6100]"
              />
              <p className="editorial-lead text-base sm:text-xl text-[#56554E] max-w-xl">
                Gratitud Coffee nace como un espacio para el desarrollo de la espiritualidad, donde
                el café de especialidad convive con la conciencia, el despertar interior, la escucha
                y la energía ancestral. Un lugar donde la experiencia sensorial del café se integra
                con prácticas de interioridad y encuentros que invitan a explorar nuevas formas de
                conexión, organizados junto a Almas en Gratitud.
              </p>

              <div className="rounded-[16px] border border-[#DDD8CE] bg-white p-5 sm:p-6 space-y-4 max-w-xl">
                <p className="flex items-start gap-2.5 text-sm">
                  <MapPin className="w-4 h-4 text-[#FF6100] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="editorial-body text-sm text-[#56554E]">
                    <span className="font-semibold text-[#20201D] mr-1.5">Dirección:</span>
                    {ADDRESS}
                  </span>
                </p>
                <div className="border-t border-[#DDD8CE]" />
                <p className="flex items-start gap-2.5 text-sm">
                  <Clock className="w-4 h-4 text-[#FF6100] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="editorial-body text-sm text-[#56554E]">
                    <span className="font-semibold text-[#20201D] mr-1.5">Horarios de atención:</span>
                    <a
                      href={buildWhatsAppUrl('Hola, quisiera confirmar los horarios de atención de Gratitud Coffee en Modelia.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#FF6100] hover:underline underline-offset-4"
                    >
                      Consultar por WhatsApp
                    </a>
                  </span>
                </p>

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-[#DDD8CE] bg-[#EFECE3]">
                  <iframe
                    title="Ubicación de Gratitud Coffee en Modelia, Bogotá"
                    src={MAPS_EMBED}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={MAPS_DIRECTIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oryzo-pill-cta inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    Cómo llegar
                  </a>
                  <a
                    href={WAZE_DIRECTIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oryzo-ghost-btn inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap"
                  >
                    Abrir en Waze
                  </a>
                  <a
                    href={MAPS_REVIEWS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#56554E] hover:text-[#FF6100] transition-colors"
                  >
                    <Star className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    Ver reseñas en Google
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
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
            </div>
          </div>
        </EditorialSection>

        {/* RECORRIDO FOTOGRÁFICO DE AMBIENTES REALES */}
        <EditorialSection tone="white" containerClassName="py-16 lg:py-20">
          <div className="space-y-8">
            <div data-gsap-reveal className="max-w-2xl space-y-2">
              <SectionKicker>Recorrido fotográfico real</SectionKicker>
              <p className="editorial-lead text-base sm:text-lg text-[#56554E]">
                Nuestros ambientes son un espacio para vivir una experiencia ritual.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {REAL_ENVIRONMENTS.map((photo, idx) => (
                <article
                  key={photo.src}
                  data-gsap-reveal
                  data-gsap-delay={`${idx * 0.08}`}
                  className="rounded-[16px] border border-[#DDD8CE] bg-[#F8F7F2] overflow-hidden"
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
                </article>
              ))}
            </div>
          </div>
        </EditorialSection>

        {/* IDENTIDAD Y CONVIVENCIA DE MARCAS */}
        <EditorialSection tone="paper" borderBottom={false} containerClassName="py-16 lg:py-20">
          <div className="mb-10">
            <CelestialDivider symbol="orbit" />
          </div>

          <div
            data-gsap-reveal
            className="rounded-[16px] border border-[#DDD8CE] bg-white p-6 sm:p-10 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4 max-w-3xl">
              <SectionKicker>Identidad del espacio</SectionKicker>
              <EditorialHeadline
                size="card"
                before="Café de especialidad y encuentros de almas"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E]">
                Gratitud Coffee es un espacio energético donde se realizan encuentros para expandir
                la conciencia y desarrollar la espiritualidad.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-[#DDD8CE]">
              <Link
                href={ROUTES.gratitud.agenda}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3A52] border-b border-[#0D3A52]/45 pb-1 hover:text-[#FF6100] hover:border-[#FF6100] transition-colors"
              >
                Consultar agenda del espacio
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hola, quisiera consultar por una visita al espacio de Gratitud Coffee en Modelia.'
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
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
