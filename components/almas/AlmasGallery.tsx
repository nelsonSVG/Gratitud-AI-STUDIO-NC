'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Expand } from 'lucide-react';
import { ALMAS_GALLERY } from '@/lib/data/almas-gallery';
import { PhotoLightbox } from '@/components/shared/PhotoLightbox';

/**
 * Galería editorial de Experiencias: mosaico de piezas de tamaños variados
 * que abre el visor compartido (flechas, teclado, contador y miniaturas).
 * Las fotos viven en lib/data/almas-gallery.ts.
 */
export function AlmasGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (ALMAS_GALLERY.length === 0) return null;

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

      {activeIndex !== null && (
        <PhotoLightbox
          items={ALMAS_GALLERY}
          index={activeIndex}
          label="Galería"
          onClose={() => setActiveIndex(null)}
          onIndexChange={setActiveIndex}
        />
      )}
    </>
  );
}
