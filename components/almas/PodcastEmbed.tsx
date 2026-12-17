'use client';

import React from 'react';
import { ArrowUpRight, Headphones, Pause, Play } from 'lucide-react';
import { ALMAS_PODCAST, ALMAS_PODCAST_EPISODES } from '@/lib/data/almas-podcast';
import { usePodcastPlayer } from './PodcastPlayer';

/**
 * Tarjeta de los últimos episodios de Interiormente. Cada fila carga su
 * episodio en el reproductor único de Spotify (ver PodcastPlayer), que vive
 * flotando en la página: un solo audio a la vez, con siguiente y anterior.
 * Al publicar un episodio nuevo, se agrega arriba en ALMAS_PODCAST_EPISODES
 * (lib/data/almas-podcast.ts) y sale el último de la lista.
 */
export function PodcastEmbed() {
  const { currentIndex, isPlaying, playEpisode } = usePodcastPlayer();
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
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#856632] border-b border-[#856632]/45 pb-0.5 hover:text-[#26221C] transition-colors"
        >
          Abrir en Spotify
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>

      <ul className="space-y-2">
        {episodes.map((episode, index) => {
          const isCurrent = index === currentIndex;
          return (
            <li
              key={episode.url}
              className={`flex items-center gap-3 rounded-[12px] border bg-white px-3 py-2.5 transition-colors ${
                isCurrent ? 'border-[#856632] ring-1 ring-[#856632]/30' : 'border-[#E9E2D2] hover:border-[#856632]/60'
              }`}
            >
              <button
                type="button"
                onClick={() => playEpisode(index)}
                aria-label={isCurrent && isPlaying ? `Pausar ${episode.title}` : `Reproducir ${episode.title}`}
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                  isCurrent ? 'bg-[#856632] text-white' : 'bg-[#221E19] text-white hover:bg-[#856632]'
                }`}
              >
                {isCurrent && isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 fill-current translate-x-[1px]" strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
              <button type="button" onClick={() => playEpisode(index)} className="min-w-0 flex-1 text-left">
                <span className="block truncate text-sm font-semibold text-[#26221C]">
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
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#856632] transition hover:bg-[#FAF7F2]"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>

      <p className="px-1 pt-3 text-xs text-[#56554E]">
        Al dar play, el reproductor aparece flotando abajo y sigue sonando mientras navegas.
      </p>
    </div>
  );
}
