'use client';

import React from 'react';
import Image from 'next/image';
import { Headphones, LoaderCircle, Pause, Play } from 'lucide-react';
import { ASSETS } from '@/lib/links';
import { ALMAS_PODCAST, ALMAS_PODCAST_EPISODES } from '@/lib/data/almas-podcast';
import { usePodcastPlayer } from './PodcastPlayer';
import { SpotifyLogo } from './SpotifyLogo';

/**
 * Tarjeta de los últimos episodios de Interiormente, en estilo propio claro
 * que emula las tarjeticas del embebido de Spotify: carátula de acuarela,
 * sello "Podcast Interiormente", título del capítulo, fecha y duración, con
 * el play a la derecha y el logo de Spotify como acceso externo. Cada fila
 * carga su episodio en el reproductor único flotante (ver PodcastPlayer):
 * un solo audio a la vez, con siguiente y anterior. Al publicar un episodio
 * nuevo, se agrega arriba en ALMAS_PODCAST_EPISODES
 * (lib/data/almas-podcast.ts) y sale el último de la lista.
 */
export function PodcastEmbed() {
  const { currentIndex, isPlaying, isLoading, playEpisode } = usePodcastPlayer();
  const episodes = ALMAS_PODCAST_EPISODES.slice(0, 5);

  return (
    <div className="rounded-[18px] border border-[#DFD8CC] bg-[#FAF7F2] p-3 sm:p-4">
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-[#26221C]">
          <Headphones className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
          Últimos episodios
        </p>
        <a
          href={ALMAS_PODCAST.showUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#856632] border-b border-[#856632]/45 pb-0.5 hover:text-[#26221C] transition-colors"
        >
          Abrir en Spotify
          <SpotifyLogo className="h-3.5 w-3.5 text-[#856632]" />
        </a>
      </div>

      <ul className="space-y-2">
        {episodes.map((episode, index) => {
          const isCurrent = index === currentIndex;
          return (
            <li
              key={episode.url}
              className={`relative flex items-center gap-3 rounded-[12px] border bg-white px-3 py-2.5 transition-colors ${
                isCurrent ? 'border-[#856632] ring-1 ring-[#856632]/30' : 'border-[#E9E2D2] hover:border-[#856632]/60'
              }`}
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-[#DFD8CC] bg-[#FAF7F2]">
                <Image
                  src={ASSETS.photos.podcastCard}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>

              <button type="button" onClick={() => playEpisode(index)} className="min-w-0 flex-1 text-left">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-[#856632]">
                  Podcast Interiormente
                </span>
                <span className="mt-0.5 block truncate text-sm font-semibold text-[#26221C]">
                  {episode.title}
                </span>
                <span className="mt-0.5 block text-xs text-[#56554E]">
                  {episode.dateLabel} · {episode.durationLabel}
                </span>
              </button>

              <a
                href={episode.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir ${episode.title} en Spotify`}
                title="Abrir en Spotify"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#856632]/45 bg-white text-[#856632] shadow-sm transition hover:bg-[#856632] hover:text-white"
              >
                <SpotifyLogo className="h-[18px] w-[18px]" />
              </a>

              <button
                type="button"
                onClick={() => playEpisode(index)}
                aria-label={
                  isCurrent && isLoading
                    ? `Cargando ${episode.title}`
                    : isCurrent && isPlaying
                      ? `Pausar ${episode.title}`
                      : `Reproducir ${episode.title}`
                }
                aria-busy={isCurrent && isLoading}
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                  isCurrent ? 'bg-[#856632] text-white' : 'bg-[#221E19] text-white hover:bg-[#856632]'
                }`}
              >
                {isCurrent && isLoading ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
                ) : isCurrent && isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px] fill-current" strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
              {isCurrent && isLoading && (
                <span className="absolute inset-x-3 bottom-1 h-[3px] overflow-hidden rounded-full bg-[#EFE9DC]" aria-hidden="true">
                  <span className="podcast-loading-bar block h-full w-1/3 rounded-full bg-[#C6A56D]" />
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <p className="px-1 pt-3 text-xs text-[#56554E]">
        Al dar play, el reproductor aparece flotando abajo, centrado, y sigue sonando mientras
        navegas.
      </p>
    </div>
  );
}
