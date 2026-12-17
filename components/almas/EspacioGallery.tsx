'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Expand } from 'lucide-react';
import { ESPACIO_PHOTOS } from '@/lib/data/espacio-photos';
import { PhotoLightbox } from '@/components/shared/PhotoLightbox';

/**
 * Retícula editorial del Espacio de Gratitud Coffee en la home: la foto
 * vertical de Felipe con guitarra ocupa dos filas completa (9:16) a la
 * izquierda, y a su derecha van el salón y la mesa de trabajo, la segunda
 * un poco más abajo. Cualquiera abre el visor con todas las fotos.
 */
const GRID = [
  {
    index: 1,
    caption: 'Encuentros con música',
    frameClassName: 'col-span-5 row-span-2',
    imageClassName: 'object-cover object-center',
  },
  {
    index: 0,
    caption: 'El salón de encuentro',
    frameClassName: 'col-span-7 sm:translate-y-0',
    imageClassName: 'object-cover object-center',
  },
  {
    index: 2,
    caption: 'La mesa de trabajo',
    frameClassName: 'col-span-7 sm:translate-y-3',
    imageClassName: 'object-cover object-center',
  },
];

export function EspacioGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-12 gap-3 sm:gap-4 pb-3">
        {GRID.map((entry) => {
          const item = ESPACIO_PHOTOS[entry.index];
          const isTall = entry.frameClassName.includes('row-span-2');
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(entry.index)}
              aria-label={`Ampliar fotografía: ${item.alt}`}
              title={entry.caption}
              className={`group relative overflow-hidden rounded-[16px] border border-[#DFD8CC] bg-[#EFECE3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#856632] ${entry.frameClassName} ${
                isTall ? '' : 'aspect-[16/10]'
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 340px"
                className={`${entry.imageClassName} transition-transform duration-500 group-hover:scale-[1.03]`}
                referrerPolicy="no-referrer"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#221E19]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
              <span className="absolute bottom-3 left-3 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {entry.caption}
              </span>
              <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#26221C] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {activeIndex !== null && (
        <PhotoLightbox
          items={ESPACIO_PHOTOS}
          index={activeIndex}
          label="Espacio de Gratitud Coffee"
          onClose={() => setActiveIndex(null)}
          onIndexChange={setActiveIndex}
        />
      )}
    </>
  );
}
