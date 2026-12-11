'use client';

import { Minus, Plus } from 'lucide-react';

/**
 * Control de cantidad del checkout.
 *
 * Un solo componente para kit, bolsas y oferta. Targets de 44 px en móvil,
 * etiquetas que nombran el producto y valor anunciado con `aria-live`.
 */
export function QuantityStepper({
  value,
  min = 1,
  max,
  onDecrease,
  onIncrease,
  label,
  size = 'md',
}: {
  value: number;
  min?: number;
  max: number;
  onDecrease: () => void;
  onIncrease: () => void;
  label: string;
  size?: 'sm' | 'md';
}) {
  const button = size === 'sm'
    ? 'h-9 w-9'
    : 'h-11 w-11';

  return (
    <div
      role="group"
      aria-label={`Cantidad: ${label}`}
      className="inline-flex items-center gap-0.5 rounded-full border border-[#E4E2DC] bg-white p-0.5"
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={value <= min}
        aria-label={`Quitar una unidad: ${label}`}
        className={`${button} inline-flex shrink-0 items-center justify-center rounded-full text-[#20201D] transition-colors hover:bg-[#F8F7F2] disabled:cursor-not-allowed disabled:text-[#C9C4B9] disabled:hover:bg-transparent`}
      >
        <Minus className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
      </button>
      <span
        className="min-w-6 text-center text-sm font-semibold tabular-nums text-[#20201D]"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={value >= max}
        aria-label={`Añadir una unidad: ${label}`}
        className={`${button} inline-flex shrink-0 items-center justify-center rounded-full text-[#20201D] transition-colors hover:bg-[#F8F7F2] disabled:cursor-not-allowed disabled:text-[#C9C4B9] disabled:hover:bg-transparent`}
      >
        <Plus className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
      </button>
    </div>
  );
}
