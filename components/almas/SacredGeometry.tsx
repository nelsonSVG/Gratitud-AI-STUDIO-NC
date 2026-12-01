import React from 'react';
import { HolisticMotifId } from '@/lib/types';

export function LunarCycleMotif({ className = 'w-36 h-10 text-[#C6A56D]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 44" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="22" x2="172" y2="22" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M40 12 A10 10 0 1 0 40 32 A7.5 10 0 1 1 40 12 Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="90" cy="22" r="11" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="90" cy="22" r="15" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M140 12 A10 10 0 1 1 140 32 A7.5 10 0 1 0 140 12 Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function SacredCircleMotif({ className = 'w-12 h-12 text-[#C6A56D]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.85" />
      <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      <path d="M32 4 V60 M4 32 H60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <polygon points="32,12 49.3,42 14.7,42" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.75" />
      <polygon points="32,52 49.3,22 14.7,22" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
    </svg>
  );
}

export function SolarStarMotif({ className = 'w-7 h-7 text-[#C6A56D]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M18 3 V9 M18 27 V33 M3 18 H9 M27 18 H33 M7.4 7.4 L11.6 11.6 M24.4 24.4 L28.6 28.6 M28.6 7.4 L24.4 11.6 M11.6 24.4 L7.4 28.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RadiantSunMotif({ className = 'w-10 h-10 text-[#C6A56D]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" strokeDasharray="2 3" />
      <path
        d="M24 4 V11 M24 37 V44 M4 24 H11 M37 24 H44 M9.8 9.8 L14.8 14.8 M33.2 33.2 L38.2 38.2 M38.2 9.8 L33.2 14.8 M14.8 33.2 L9.8 38.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function LotusPresenceMotif({ className = 'w-8 h-8 text-[#856632]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M20 7 C15 14 15 22 20 28 C25 22 25 14 20 7 Z" stroke="currentColor" strokeWidth="1.35" />
      <path d="M20 28 C12 25 9 19 10 12 C14 15 17 20 20 28 Z" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.85" />
      <path d="M20 28 C28 25 31 19 30 12 C26 15 23 20 20 28 Z" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.85" />
      <path d="M8 29 Q20 34 32 29" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
      <circle cx="20" cy="18" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function TarotArcanaMotif({ className = 'w-8 h-8 text-[#856632]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="5" width="22" height="30" rx="3" stroke="currentColor" strokeWidth="1.35" />
      <rect x="12" y="8" width="16" height="24" rx="1.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M20 13 V27 M15 20 H25 M16.8 16.8 L23.2 23.2 M23.2 16.8 L16.8 23.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function ConstellationNodesMotif({ className = 'w-8 h-8 text-[#856632]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="2 3" />
      <path d="M11 26 L18 13 L29 17 L21 29 Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11" cy="26" r="2.3" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="18" cy="13" r="2.3" fill="currentColor" />
      <circle cx="29" cy="17" r="2.3" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <circle cx="21" cy="29" r="2.3" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

export function SpiralBreathMotif({ className = 'w-8 h-8 text-[#856632]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 20 C20 17.5 23 17.5 23 20 C23 24 17 24 17 19.5 C17 14 26 14 26 20 C26 27 14 27 14 19.5 C14 11 29 11 29 20 C29 30 11 31 10 21"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoffeeRitualSunMotif({ className = 'w-8 h-8 text-[#C24600]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M12 19 A8 8 0 0 1 28 19" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M20 6 V9 M10.5 10 L12.6 12.1 M29.5 10 L27.4 12.1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M10 22 H28 L26.5 31 C26.2 32.8 24.7 34 22.9 34 H15.1 C13.3 34 11.8 32.8 11.5 31 Z" stroke="currentColor" strokeWidth="1.35" />
      <path d="M28 24 H30.5 C32 24 33 25 33 26.5 C33 28 32 29 30.5 29 H27.2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function SoundWaveMoonMotif({ className = 'w-12 h-12 text-[#856632]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M23 13 A11 11 0 1 0 23 35 A8.5 11 0 1 1 23 13 Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M29 18 A7 7 0 0 1 29 30" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M33 14 A12 12 0 0 1 33 34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
      <circle cx="14" cy="14" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function HolisticMotifIcon({
  motifId = 'sun',
  className = 'w-7 h-7 text-[#856632]',
}: {
  motifId?: HolisticMotifId;
  className?: string;
}) {
  switch (motifId) {
    case 'lotus':
      return <LotusPresenceMotif className={className} />;
    case 'tarot':
      return <TarotArcanaMotif className={className} />;
    case 'constellation':
      return <ConstellationNodesMotif className={className} />;
    case 'sacred-circle':
      return <SacredCircleMotif className={className} />;
    case 'moon':
      return <SoundWaveMoonMotif className={className} />;
    case 'spiral':
      return <SpiralBreathMotif className={className} />;
    case 'sun':
    default:
      return <RadiantSunMotif className={className} />;
  }
}
