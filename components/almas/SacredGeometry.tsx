import React from 'react';
import { HolisticMotifId } from '@/lib/types';
import { AlmasServiceIllustration } from '@/components/shared/HolisticLineArt';

export function LunarCycleMotif({ className = 'w-36 h-10 text-[#FF6100]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 44" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="22" x2="172" y2="22" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.1" />
      <path d="M40 12 A10 10 0 1 0 40 32 A7.5 10 0 1 1 40 12 Z" stroke="#29251F" strokeWidth="1.45" />
      <circle cx="90" cy="22" r="11" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="90" cy="22" r="15" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 3" />
      <path d="M140 12 A10 10 0 1 1 140 32 A7.5 10 0 1 0 140 12 Z" stroke="#29251F" strokeWidth="1.45" />
    </svg>
  );
}

export function SacredCircleMotif({ className = 'w-12 h-12 text-[#FF6100]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.9" />
      <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
      <path d="M32 4 V60 M4 32 H60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <polygon points="32,12 49.3,42 14.7,42" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.85" />
      <polygon points="32,52 49.3,22 14.7,22" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
    </svg>
  );
}

export function SolarStarMotif({ className = 'w-7 h-7 text-[#FF6100]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="1.45" />
      <path
        d="M18 3 V9 M18 27 V33 M3 18 H9 M27 18 H33 M7.4 7.4 L11.6 11.6 M24.4 24.4 L28.6 28.6 M28.6 7.4 L24.4 11.6 M11.6 24.4 L7.4 28.6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RadiantSunMotif({ className = 'w-10 h-10 text-[#FF6100]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.5" strokeDasharray="2 3" />
      <path
        d="M24 4 V11 M24 37 V44 M4 24 H11 M37 24 H44 M9.8 9.8 L14.8 14.8 M33.2 33.2 L38.2 38.2 M38.2 9.8 L33.2 14.8 M14.8 33.2 L9.8 38.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="2.4" fill="currentColor" />
    </svg>
  );
}

export function TarotArcanaMotif({ className = 'w-8 h-8 text-[#FF6100]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="5" width="22" height="30" rx="3" stroke="currentColor" strokeWidth="1.35" />
      <rect x="12" y="8" width="16" height="24" rx="1.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M20 13 V27 M15 20 H25 M16.8 16.8 L23.2 23.2 M23.2 16.8 L16.8 23.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function CoffeeRitualSunMotif({ className = 'w-9 h-9 text-[#FF6100]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <path d="M13 20 A9 9 0 0 1 31 20" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M22 5 V9 M11.5 10 L14 12.5 M32.5 10 L30 12.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M11 23 H31 L29.3 33 C29 35 27.3 36.5 25.3 36.5 H16.7 C14.7 36.5 13 35 12.7 33 Z" stroke="#222220" strokeWidth="1.45" />
      <path d="M31 25 H33.8 C35.5 25 36.8 26.2 36.8 27.8 C36.8 29.4 35.5 30.6 33.8 30.6 H30" stroke="#222220" strokeWidth="1.3" />
      <ellipse cx="21" cy="29.5" rx="2.2" ry="3.2" stroke="currentColor" strokeWidth="1.15" />
    </svg>
  );
}

export function SoundWaveMoonMotif({ className = 'w-12 h-12 text-[#FF6100]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M23 13 A11 11 0 1 0 23 35 A8.5 11 0 1 1 23 13 Z" stroke="#29251F" strokeWidth="1.45" />
      <path d="M29 18 A7 7 0 0 1 29 30" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M33 14 A12 12 0 0 1 33 34" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.65" />
      <circle cx="14" cy="14" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function HolisticMotifIcon({
  motifId = 'sun',
  className = 'w-16 h-16',
}: {
  motifId?: HolisticMotifId;
  className?: string;
}) {
  return <AlmasServiceIllustration motifId={motifId} className={className} />;
}
