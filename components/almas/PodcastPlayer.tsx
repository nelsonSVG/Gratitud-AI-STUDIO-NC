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
  Headphones,
  LoaderCircle,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { ASSETS } from '@/lib/links';
import { ALMAS_PODCAST, ALMAS_PODCAST_EPISODES } from '@/lib/data/almas-podcast';
import { SpotifyLogo } from './SpotifyLogo';

/**
 * Reproductor único de Spotify (IFrame API) para todo el sitio de Almas.
 * Un solo controlador maneja todos los episodios: al dar play en uno, los
 * demás se detienen solos. La barra flotante vive en el layout de la marca,
 * centrada abajo, con diseño propio en tono claro: el embebido oficial
 * de Spotify queda como motor de audio oculto y la interfaz (carátula,
 * título, progreso y controles) es nativa del sitio.
 */

interface PodcastPlayerState {
  currentIndex: number;
  isPlaying: boolean;
  isLoading: boolean;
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
  seek?: (positionMs: number) => void;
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

function formatTime(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return '0:00';
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function PodcastPlayerProvider({ children }: { children: React.ReactNode }) {
  const embedRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const loadingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playRequestRef = useRef(0);

  const [scrubMs, setScrubMs] = useState<number | null>(null);
  const scrubbingRef = useRef(false);
  const scrubMsRef = useRef(0);
  const seekTargetRef = useRef(0);
  const seekGuardUntilRef = useRef(0);

  const startLoading = useCallback(() => {
    setIsLoading(true);
    setIsPlaying(false);
    if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
    // Si el audio nunca confirma reproducción, la animación se apaga sola.
    // Nada vuelve a dar play por su cuenta: solo el gesto del usuario.
    loadingTimeoutRef.current = setTimeout(() => setIsLoading(false), 7000);
  }, []);
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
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
            if (typeof event.data.isPaused === 'boolean') {
              setIsPlaying(!event.data.isPaused);
              setIsLoading(false);
              if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
            }
            if (typeof event.data.duration === 'number') setDurationMs(event.data.duration);
            if (typeof event.data.position === 'number') {
              // Mientras el usuario arrastra o recién buscó, los reportes viejos
              // no jalan la barra de vuelta: se ignoran hasta llegar al destino.
              if (scrubbingRef.current) return;
              const guardActive = seekGuardUntilRef.current > Date.now();
              if (guardActive && Math.abs(event.data.position - seekTargetRef.current) > 1500) return;
              setPositionMs(event.data.position);
            }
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

  const isPlayingRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const playEpisode = useCallback((index: number) => {
    const episode = ALMAS_PODCAST_EPISODES[index];
    if (!episode) return;
    // Mismo episodio ya cargado: alternar play/pausa en vez de recargar.
    if (index === currentIndexRef.current && controllerRef.current) {
      setIsOpen(true);
      if (!isPlayingRef.current) startLoading();
      controllerRef.current.togglePlay();
      return;
    }
    setCurrentIndex(index);
    setPositionMs(0);
    setDurationMs(0);
    setIsOpen(true);
    startLoading();
    const controller = controllerRef.current;
    if (!controller) {
      window.open(episode.url, '_blank', 'noopener,noreferrer');
      return;
    }
    const request = ++playRequestRef.current;
    const confirmPlay = () => {
      // Solo confirma el play si nadie pausó ni cambió de episodio entretanto.
      if (playRequestRef.current !== request || isPlayingRef.current) return;
      try {
        controller.play();
      } catch {
        // El botón de play queda disponible para intentar de nuevo.
      }
    };
    try {
      const loaded = controller.loadUri(episodeUri(index), 0, true);
      if (loaded && typeof (loaded as Promise<void>).then === 'function') {
        (loaded as Promise<void>).then(confirmPlay).catch(confirmPlay);
      }
      setTimeout(confirmPlay, 3000);
    } catch {
      confirmPlay();
    }
  }, [startLoading]);

  const togglePlay = useCallback(() => {
    // Cualquier play confirmado en camino queda anulado: manda el gesto actual.
    playRequestRef.current += 1;
    const controller = controllerRef.current;
    if (!controller) {
      playEpisode(currentIndexRef.current);
      return;
    }
    if (!isPlaying) startLoading();
    else setIsLoading(false);
    controller.togglePlay();
  }, [playEpisode, isPlaying, startLoading]);

  const next = useCallback(() => {
    playEpisode(Math.min(currentIndexRef.current + 1, ALMAS_PODCAST_EPISODES.length - 1));
  }, [playEpisode]);

  const prev = useCallback(() => {
    playEpisode(Math.max(currentIndexRef.current - 1, 0));
  }, [playEpisode]);

  const scrubMsFromClientX = useCallback(
    (clientX: number, rect: DOMRect) => {
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      return Math.round(ratio * durationMs);
    },
    [durationMs]
  );

  const handleScrubStart = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (durationMs <= 0) return;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Sin captura activa el arrastre sigue con los eventos del botón.
      }
      scrubbingRef.current = true;
      const startMs = scrubMsFromClientX(event.clientX, event.currentTarget.getBoundingClientRect());
      scrubMsRef.current = startMs;
      setScrubMs(startMs);
    },
    [durationMs, scrubMsFromClientX]
  );

  const handleScrubMove = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (!scrubbingRef.current) return;
      const nextMs = scrubMsFromClientX(event.clientX, event.currentTarget.getBoundingClientRect());
      scrubMsRef.current = nextMs;
      setScrubMs(nextMs);
    },
    [scrubMsFromClientX]
  );

  const handleScrubEnd = useCallback(() => {
    if (!scrubbingRef.current) return;
    scrubbingRef.current = false;
    // El destino es el valor del arrastre, sin recalcularlo al soltar.
    const target = Math.max(0, Math.min(scrubMsRef.current, durationMs - 500));
    setScrubMs(null);
    seekTargetRef.current = target;
    seekGuardUntilRef.current = Date.now() + 2000;
    setPositionMs(target);
    try {
      // El IFrame API recibe la posición de búsqueda en segundos.
      controllerRef.current?.seek?.(Math.round(target / 1000));
    } catch {
      // La barra conserva la posición pedida; el siguiente reporte la ajusta.
    }
  }, [durationMs]);

  const currentEpisode = ALMAS_PODCAST_EPISODES[currentIndex];
  const displayPositionMs = scrubMs ?? positionMs;
  const progress = durationMs > 0 ? Math.min(100, (displayPositionMs / durationMs) * 100) : 0;
  const controlButton =
    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#26221C] transition hover:bg-[#FAF7F2] disabled:opacity-30';

  return (
    <PodcastPlayerContext.Provider
      value={{ currentIndex, isPlaying, isLoading, isOpen, playEpisode, togglePlay, next, prev, setOpen: setIsOpen }}
    >
      {children}

      {/* Motor de audio de Spotify: invisible pero dentro de la vista. El contenedor fijo
          envuelve al div que Spotify reemplaza, para conservar la posición. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 z-0 h-[96px] w-[320px] opacity-0"
      >
        <div ref={embedRef} className="h-full w-full" />
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-[76px] z-40 flex justify-center px-3 sm:bottom-5">
        <div
          aria-hidden={!isOpen}
          className={`pointer-events-auto w-[min(94vw,540px)] rounded-[18px] border border-[#DFD8CC] bg-white/97 p-2.5 shadow-[0_12px_40px_rgba(38,34,28,0.16)] backdrop-blur transition-all duration-300 sm:p-3 ${
            isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-[12px] border border-[#DFD8CC] bg-[#FAF7F2] sm:block">
              <Image
                src={ASSETS.photos.podcastCard}
                alt=""
                fill
                sizes="48px"
                className="object-cover object-top"
                referrerPolicy="no-referrer"
              />
              {(isPlaying || isLoading) && (
                <span className="absolute inset-x-0 bottom-0 h-1 bg-[#856632]">
                  <span className={`block h-full bg-[#C6A56D] ${isLoading ? 'podcast-loading-bar w-1/3' : 'animate-pulse'}`} />
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="hidden items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#856632] sm:flex">
                <Headphones className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                Podcast Interiormente
              </p>
              <p className="truncate text-[13px] font-semibold text-[#26221C] sm:text-sm">{currentEpisode.title}</p>
              <p className="hidden truncate text-[11px] text-[#56554E] sm:block">
                {isLoading ? 'Cargando episodio…' : `${currentEpisode.dateLabel} · ${formatTime(durationMs || parseDurationLabel(currentEpisode.durationLabel))}`}
              </p>
            </div>

            <button type="button" onClick={prev} disabled={currentIndex === 0} aria-label="Episodio anterior" className={controlButton}>
              <SkipBack className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isLoading ? 'Cargando episodio' : isPlaying ? 'Pausar episodio' : 'Reproducir episodio'}
              aria-busy={isLoading}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#221E19] text-white transition hover:bg-[#856632]"
            >
              {isLoading ? (
                <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
              ) : isPlaying ? (
                <Pause className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px] fill-current" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={next}
              disabled={currentIndex >= ALMAS_PODCAST_EPISODES.length - 1}
              aria-label="Episodio siguiente"
              className={controlButton}
            >
              <SkipForward className="h-4 w-4 fill-current" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <a
              href={currentEpisode.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir episodio en Spotify"
              title="Abrir en Spotify"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#856632]/45 bg-white text-[#856632] shadow-sm transition hover:bg-[#856632] hover:text-white sm:inline-flex"
            >
              <SpotifyLogo className="h-[18px] w-[18px]" />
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

          <div className="mt-1.5 flex justify-center sm:mt-2.5">
          <div className="flex w-[64%] items-center gap-2.5 sm:w-full">
            <span className="hidden font-data text-[11px] tabular-nums text-[#56554E] sm:block">{formatTime(displayPositionMs)}</span>
            <button
              type="button"
              onPointerDown={handleScrubStart}
              onPointerMove={handleScrubMove}
              onPointerUp={handleScrubEnd}
              onPointerCancel={handleScrubEnd}
              aria-label="Buscar en el episodio"
              className="group relative h-4 flex-1 touch-none"
            >
              <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-[#EFE9DC]">
                {isLoading && <span className="podcast-loading-bar block h-full w-1/3 rounded-full bg-[#C6A56D]" />}
              </span>
              <span
                className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#856632] transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
              <span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#856632] bg-white shadow-sm transition-[left] duration-300"
                style={{ left: `${progress}%` }}
              />
            </button>
            <span className="hidden font-data text-[11px] tabular-nums text-[#56554E] sm:block">
              {formatTime(durationMs || parseDurationLabel(currentEpisode.durationLabel))}
            </span>
          </div>
          </div>
        </div>
      </div>

      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir reproductor del podcast Interiormente"
          className="fixed bottom-4 left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#DFD8CC] bg-white px-4 py-2.5 text-xs font-semibold text-[#26221C] shadow-[0_8px_24px_rgba(38,34,28,0.16)] transition hover:border-[#856632]"
        >
          <Headphones className="h-4 w-4 text-[#856632]" strokeWidth={1.8} aria-hidden="true" />
          Podcast
          {isPlaying && <span className="h-2 w-2 rounded-full bg-[#856632]" aria-hidden="true" />}
        </button>
      )}
    </PodcastPlayerContext.Provider>
  );
}

function parseDurationLabel(label: string): number {
  const match = label.match(/(\d+)\s*min(?:\s*(\d+)\s*s)?/);
  if (!match) return 0;
  return (Number(match[1]) * 60 + Number(match[2] ?? 0)) * 1000;
}
