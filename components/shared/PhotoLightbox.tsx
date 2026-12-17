'use client';

import React, { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Visor a pantalla completa en fondo claro, con flechas, teclado (Escape y
 * flechas), contador y tira de miniaturas para saltar a cualquier foto.
 */
export function PhotoLightbox({
  items,
  index,
  label,
  onClose,
  onIndexChange,
}: {
  items: LightboxItem[];
  index: number;
  label: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const active = items[index];
  const step = useCallback(
    (delta: number) => onIndexChange((index + delta + items.length) % items.length),
    [index, items.length, onIndexChange]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, step]);

  if (!active) return null;

  const navButton =
    'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-sm transition hover:bg-white/20';

  // Portal al body: las animaciones con transform de la página encierran a los
  // elementos fixed, y el visor debe tapizar toda la ventana.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex flex-col bg-[#14110D]/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 sm:px-8 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.08em]">
          {label} · {index + 1} de {items.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar visor"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
        >
          <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 px-14 sm:px-24" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-full w-full">
          <Image src={active.src} alt={active.alt} fill sizes="100vw" className="object-contain" priority />
        </div>
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Fotografía anterior"
          className={`${navButton} absolute left-3 sm:left-6 top-1/2 -translate-y-1/2`}
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Fotografía siguiente"
          className={`${navButton} absolute right-3 sm:right-6 top-1/2 -translate-y-1/2`}
        >
          <ChevronRight className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <p className="px-6 pt-3 text-center text-sm text-white/85">
        {active.caption ?? active.alt}
      </p>

      <div
        className="flex gap-2 overflow-x-auto px-4 sm:px-8 pb-5 pt-3 justify-start sm:justify-center"
        onClick={(e) => e.stopPropagation()}
        aria-label="Miniaturas de fotografías"
      >
        {items.map((item, itemIndex) => (
          <button
            key={item.src}
            type="button"
            onClick={() => onIndexChange(itemIndex)}
            aria-label={`Ver fotografía ${itemIndex + 1}: ${item.alt}`}
            aria-current={itemIndex === index ? 'true' : undefined}
            className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-[8px] border bg-white transition ${
              itemIndex === index
                ? 'border-[#856632] ring-2 ring-[#856632]/50'
                : 'border-white/20 opacity-60 hover:opacity-100'
            }`}
          >
            <Image src={item.src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
}
