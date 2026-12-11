'use client';

import Image from 'next/image';
import type { GrindId } from '@/lib/funnel/kit-offer';

const OPTIONS = [
  { id: 'grano' as const, label: 'En grano', icon: '/assets/gratitud/iconos/preparacion/coffee-beans.webp' },
  { id: 'espresso' as const, label: 'Molido', icon: '/assets/gratitud/iconos/preparacion/coffee-ground.webp' },
];

/** Selector de molienda para una bolsa concreta. */
export function GrindToggle({
  value,
  onChange,
  label,
}: {
  value: GrindId;
  onChange: (grind: GrindId) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={`Molienda de ${label}`}
      className="inline-flex rounded-full border border-[#E4E2DC] bg-[#F8F7F2] p-0.5"
    >
      {OPTIONS.map(option => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`inline-flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 text-sm font-semibold transition-colors sm:min-h-9 sm:gap-1.5 sm:px-3 ${
            value === option.id
              ? 'bg-white text-[#20201D] shadow-sm'
              : 'text-[#56554E] hover:text-[#20201D]'
          }`}
        >
          <Image
            src={option.icon}
            alt=""
            width={16}
            height={16}
            unoptimized
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 ${value === option.id ? '' : 'opacity-60 grayscale'}`}
          />
          {option.label}
        </button>
      ))}
    </div>
  );
}
