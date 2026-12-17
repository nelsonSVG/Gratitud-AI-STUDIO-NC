'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { ALMAS_GALLERY } from '@/lib/data/almas-gallery';

/**
 * Galería editorial de Experiencias: mosaico de piezas de tamaños variados
 * con visor a pantalla completa (flechas, teclado, Escape y contador).
 * Las fotos viven en lib/data/almas-gallery.ts.
 */
export function AlmasGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setActiveIndex((current) =>
        current === null ? current : (current + delta + ALMAS_GALLERY.length) % ALMAS_GALLERY.length
      ),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, close, step]);

  if (ALMAS_GALLERY.length === 0) return null;
  const active = activeIndex === null ? null : ALMAS_GALLERY[activeIndex];

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[190px] gap-3 sm:gap-4 [grid-auto-flow:dense]">
        {ALMAS_GALLERY.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ampliar fotografía: ${item.alt}`}
            className={`group relative overflow-hidden rounded-[16px] border border-[#DFD8CC] bg-[#EFECE3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#856632] ${
              item.wide ? 'col-span-2' : ''
            } ${item.wideMd ? 'md:col-span-2' : ''} ${item.tall ? 'row-span-2' : ''}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 50vw, 340px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#221E19]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#26221C] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Expand className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </span>
            {item.caption && (
              <span className="absolute inset-x-3 bottom-3 text-left text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {item.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {active && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visor de fotografía de la galería"
          className="fixed inset-0 z-50 flex flex-col bg-[#FAF7F2]/98 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 text-[#26221C]">
            <p className="text-xs font-semibold uppercase tracking-[0.08em]">
              Galería · {activeIndex + 1} de {ALMAS_GALLERY.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar visor"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD8CC] bg-white text-[#26221C] transition hover:border-[#856632]"
            >
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1 px-14 sm:px-24 pb-4" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-full w-full">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Fotografía anterior"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD8CC] bg-white text-[#26221C] shadow-sm transition hover:border-[#856632]"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Fotografía siguiente"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD8CC] bg-white text-[#26221C] shadow-sm transition hover:border-[#856632]"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <p className="px-6 pb-6 text-center text-sm text-[#56554E]">
            {active.caption ?? active.alt}
          </p>
        </div>
      )}
    </>
  );
}
