import React from 'react';
import { ALMAS_PODCAST } from '@/lib/data/almas-podcast';

/**
 * Reproductor de Spotify del podcast Interiormente.
 * Si en el futuro se entrega un archivo de audio directo, se muestra además
 * un reproductor nativo; sin archivo no se inventa ningún episodio.
 */
export function PodcastEmbed({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-4">
      <iframe
        title={`Spotify: ${ALMAS_PODCAST.title} con ${ALMAS_PODCAST.host}`}
        src={ALMAS_PODCAST.embedUrl}
        width="100%"
        height={compact ? 152 : 352}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        className="w-full rounded-[16px] border border-[#DFD8CC] bg-[#221E19]"
      />
      {ALMAS_PODCAST.directAudioUrl && (
        <audio controls preload="none" src={ALMAS_PODCAST.directAudioUrl} className="w-full">
          Tu navegador no soporta la reproducción de audio.
        </audio>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={ALMAS_PODCAST.showUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3 text-sm whitespace-nowrap"
        >
          Escuchar en Spotify
        </a>
        <span className="text-xs font-semibold text-[#56554E]">{ALMAS_PODCAST.ratingLabel}</span>
      </div>
    </div>
  );
}
