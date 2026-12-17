import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Headphones, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { ALMAS_PODCAST } from '@/lib/data/almas-podcast';
import { PodcastEmbed } from './PodcastEmbed';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import {
  CelestialDivider,
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

export function PodcastView() {
  return (
    <GsapScrollScope className="flex-1 flex flex-col">
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        <EditorialSection tone="ivory" containerClassName="py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#856632]">
                <Headphones className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                <span>Podcast · Almas en Gratitud</span>
              </div>
              <SectionKicker brand="almas">Interiormente · Audio y palabra</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Interiormente"
                accent="con Felipe Trujillo"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-lead text-base sm:text-lg text-[#56554E] max-w-2xl">
                {ALMAS_PODCAST.description}
              </p>
              <p className="text-sm text-[#56554E]">
                Último episodio publicado en Spotify:{' '}
                <span className="font-semibold text-[#26221C]">
                  {ALMAS_PODCAST.latestEpisodeTitle}
                </span>
                {' · '}
                {ALMAS_PODCAST.ratingLabel}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={ROUTES.almas.servicios}
                  className="almas-pill-cta inline-flex items-center justify-center px-6 py-3.5 text-sm whitespace-nowrap"
                >
                  Explorar servicios
                  <ArrowRight className="w-4 h-4 ml-2" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Felipe, quiero conocer más sobre el podcast Interiormente de Almas en Gratitud.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-ghost-btn inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                  Consultar novedades
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative aspect-[16/10] w-full max-w-[560px] overflow-hidden rounded-[18px] border border-[#DFD8CC] bg-white">
                <Image
                  src={ASSETS.photos.podcastCard}
                  alt="Felipe Trujillo, anfitrión de Interiormente, sosteniendo la carta de tarot El Juicio frente a su rostro"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        <EditorialSection tone="white" borderBottom={false} containerClassName="py-12 lg:py-16">
          <CelestialDivider brand="almas" symbol="star" />
          <div className="mx-auto max-w-3xl space-y-4">
            <SectionKicker brand="almas">Escucha un episodio aquí</SectionKicker>
            <h2 className="editorial-subheading text-2xl sm:text-3xl text-[#26221C]">
              El podcast, directamente en esta página
            </h2>
            <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-2xl">
              Los cinco episodios más recientes en formato delgado, todos con su play a la vista,
              para escuchar aquí mismo. El catálogo completo vive en el perfil oficial de Spotify.
            </p>
            <PodcastEmbed />
            {ALMAS_PODCAST.directAudioUrl === null && (
              <p className="text-xs text-[#56554E]">
                Espacio reservado para el archivo de audio directo cuando Felipe lo entregue.
              </p>
            )}
          </div>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
