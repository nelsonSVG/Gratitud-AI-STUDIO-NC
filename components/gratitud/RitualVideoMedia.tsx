'use client';

import React, { useSyncExternalStore } from 'react';

function subscribe(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  };
}

function useMediaQuery(query: string, serverValue: boolean): boolean {
  return useSyncExternalStore(
    subscribe(query),
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

/**
 * Decorative background video. Muted, looping, inline. Falls back to the
 * poster image when the visitor prefers reduced motion.
 */
export function RitualVideoMedia({ className = '' }: { className?: string }) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)', true);
  const small = useMediaQuery('(max-width: 767px)', false);

  const videoSrc = small
    ? 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/videos/ritual-720.mp4'
    : 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/videos/ritual-1080.mp4';

  if (reduceMotion) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/videos/ritual-poster.jpg"
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <video
      key={videoSrc}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      src={videoSrc}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      poster="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/videos/ritual-poster.jpg"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
