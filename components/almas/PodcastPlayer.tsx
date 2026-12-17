'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { ASSETS } from '@/lib/links';
import { ALMAS_PODCAST, ALMAS_PODCAST_EPISODES } from '@/lib/data/almas-podcast';

/**
 * Reproductor único de Spotify (IFrame API) para todo el sitio de Almas.
 * Un solo controlador maneja todos los episodios: al dar play en uno, los
 * demás se detienen solos. La barra flotante vive en el layout de la marca,
 * así que sigue visible mientras se navega entre páginas de Almas.
 */

interface PodcastPlayerState {
  currentIndex: number;
  isPlaying: boolean;
  isOpen: boolean;
  playEpisode: (index: number) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  setOpen: (open: boolean) => void;
}

const PodcastPlayerContext = createContext<PodcastPlayerState | null>(null);

export function usePodcastPlayer(): PodcastPlayerState {
  const context = useContext(PodcastPlayerContext);
  if (!context) throw new Error('usePodcastPlayer debe usarse dentro de PodcastPlayerProvider');
  return context;
}

type SpotifyController = {
  loadUri: (uri: string, position?: number, autoplay?: boolean) => Promise<void> | void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  addListener: (event: string, callback: (e: { data: { isPaused?: boolean; position?: number; duration?: number } }) => void) => void;
  removeListener?: (event: string, callback: unknown) => void;
};

type SpotifyIframeApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (controller: SpotifyController) => void
  ) => void;
};

declare global {
  interface Window {
    Spotify?: { IFrameAPI: SpotifyIframeApi };
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
  }
}

function episodeUri(index: number): string {
  const episode = ALMAS_PODCAST_EPISODES[index];
  return `spotify:episode:${episode.url.split('/episode/')[1]}`;
}

export function PodcastPlayerProvider({ children }: { children: React.ReactNode }) {
  const embedRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const currentIndexRef = useRef(0);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    let cancelled = false;

    // El SDK entrega el API como argumento del callback, no como global Spotify.
    const initController = (api?: SpotifyIframeApi) => {
      const iframeApi = api ?? window.Spotify?.IFrameAPI;
      if (cancelled || controllerRef.current || !embedRef.current || !iframeApi) return;
      iframeApi.createController(
        embedRef.current,
        { uri: episodeUri(currentIndexRef.current), width: '100%', height: 96 },
        (controller) => {
          controllerRef.current = controller;
          controller.addListener('playback_update', (event) => {
            if (typeof event.data.isPaused === 'boolean') setIsPlaying(!event.data.isPaused);
          });
        }
      );
    };

    if (window.Spotify?.IFrameAPI) {
      initController(window.Spotify.IFrameAPI);
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src*="open.spotify.com/embed/iframe-api"]'
      );
      window.onSpotifyIframeApiReady = initController;
      if (!existing) {
        const script = document.createElement('script');
        script.src = 'https://open.spotify.com/embed/iframe-api/v1';
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const playEpisode = useCallback((index: number) => {
    const episode = ALMAS_PODCAST_EPISODES[index];
    if (!episode) return;
    setCurrentIndex(index);
    setIsOpen(true);
    const controller = controllerRef.current;
    if (!controller) {
      window.open(episode.url, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      const loaded = controller.loadUri(episodeUri(index), 0, true);
      if (loaded && typeof (loaded as Promise<void>).catch === 'function') {
        (loaded as Promise<void>).catch(() => controller.play());
      }
    } catch {
      controller.play();
    }
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    const controller = controllerRef.current;
    if (!controller) {
      playEpisode(currentIndexRef.current);
      return;
    }
    controller.togglePlay();
  }, [playEpisode]);

  const next = useCallback(() => {
    playEpisode(Math.min(currentIndexRef.current + 1, ALMAS_PODCAST_EPISODES.length - 1));
  }, [playEpisode]);

  const prev = useCallback(() => {
    playEpisode(Math.max(currentIndexRef.current - 1, 0));
  }, [playEpisode]);

  const currentEpisode = ALMAS_PODCAST_EPISODES[currentIndex];

  return (
    <PodcastPlayerContext.Provider
      value={{ currentIndex, isPlaying, isOpen, playEpisode, togglePlay, next, prev, setOpen: setIsOpen }}
    >
      {children}

      {/* El host del embed vive siempre en el DOM para que el audio no se corte al minimizar. */}
      <div
        className={
          isOpen
            ? 'fixed inset-x-3 bottom-3 z-40 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[400px]'
            : 'pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0'
        }
        aria-hidden={!isOpen}
      >
          <div className="rounded-[18px] border border-[#DFD8CC] bg-white p-3 shadow-[0_12px_40px_rgba(38,34,28,0.18)]">
            <div className="flex items-center gap-3 px-1 pb-2">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[10px] border border-[#DFD8CC]">
                <Image
                  src={ASSETS.photos.podcastCard}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#856632]">
                  <Headphones className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                  Podcast Interiormente
                </p>
                <p className="truncate text-sm font-semibold text-[#26221C]">
                  {currentEpisode.title}
                </p>
              </div>
              <button
                type="button"
                onClick={prev}
                disabled={currentIndex === 0}
                aria-label="Episodio anterior"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#26221C] transition hover:bg-[#FAF7F2] disabled:opacity-30"
              >
                <SkipBack className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pausar episodio' : 'Reproducir episodio'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#221E19] text-white transition hover:bg-[#856632]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 fill-current translate-x-[1px]" strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={next}
                disabled={currentIndex >= ALMAS_PODCAST_EPISODES.length - 1}
                aria-label="Episodio siguiente"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#26221C] transition hover:bg-[#FAF7F2] disabled:opacity-30"
              >
                <SkipForward className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
              </button>
              <a
                href={currentEpisode.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir episodio en Spotify"
                title="Abrir en Spotify"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#856632] transition hover:bg-[#FAF7F2]"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimizar reproductor"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#56554E] transition hover:bg-[#FAF7F2]"
              >
                <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
            <div ref={embedRef} className="h-[96px] w-full overflow-hidden rounded-[12px]" />
          </div>
      </div>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir reproductor del podcast Interiormente"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#DFD8CC] bg-white px-4 py-2.5 text-xs font-semibold text-[#26221C] shadow-[0_8px_24px_rgba(38,34,28,0.16)] transition hover:border-[#856632]"
        >
          <Headphones className="h-4 w-4 text-[#856632]" strokeWidth={1.8} aria-hidden="true" />
          Podcast
          {isPlaying && <span className="h-2 w-2 rounded-full bg-[#856632]" aria-hidden="true" />}
        </button>
      )}
    </PodcastPlayerContext.Provider>
  );
}
