import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Headphones, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { LunarCycleMotif, SoundWaveMoonMotif } from './SacredGeometry';
import { HolisticPlate, PodcastVoiceAuraArt } from '@/components/shared/HolisticLineArt';

export function PodcastEmptyView() {
  return (
    <GsapScrollScope className="flex-1 flex flex-col">
      <main className="flex-1 bg-[#FAF7F2] text-[#29251F] flex items-center">
        <div className="w-full px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
          <div className="rounded-[12px] border border-dashed border-[#D6D1C7] bg-white overflow-hidden grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[300px] bg-[#ECEAE2] overflow-hidden">
              <div data-gsap-parallax="12" className="absolute inset-0 scale-110">
                <Image
                  src={ASSETS.generated.almasPodcastMicrofono}
                  alt="Micrófono de estudio, lámpara cálida, cuaderno de notas y taza de café para el Podcast Almas en Gratitud"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-12 flex flex-col justify-center space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <LunarCycleMotif className="w-32 h-8 text-[#FF6100]" />
                  <p className="oryzo-label text-xs text-[#C24600] flex items-center gap-2">
                    <Headphones className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    Podcast · Almas en Gratitud
                  </p>
                </div>
                <HolisticPlate tone="ivory" className="p-3 shrink-0">
                  <PodcastVoiceAuraArt className="w-20 h-20" />
                </HolisticPlate>
              </div>

              <div className="space-y-4">
                <SoundWaveMoonMotif className="sr-only" />
                <h1 className="oryzo-display text-3xl sm:text-4xl lg:text-5xl text-[#29251F]">
                  Aún no hay episodios publicados
                </h1>
                <p className="oryzo-body-lead text-base sm:text-lg text-[#5A5A56]">
                  Este espacio reunirá conversaciones pausadas sobre filosofía contemporánea,
                  espiritualidad cotidiana, tarot simbólico y café compartido. Al no contar todavía
                  con grabaciones aportadas, mantenemos la sección en espera sin inventar capítulos
                  ni reproductores ficticios.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-[18px]">
                <Link
                  href={ROUTES.almas.servicios}
                  className="almas-pill-cta inline-flex items-center justify-center px-6 py-3.5 text-xs whitespace-nowrap"
                >
                  Explorar servicios
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quisiera enterarme cuando se publiquen los primeros episodios del Podcast de Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oryzo-ghost-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#856632]" strokeWidth={1.5} aria-hidden="true" />
                  Consultar novedades
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </GsapScrollScope>
  );
}
