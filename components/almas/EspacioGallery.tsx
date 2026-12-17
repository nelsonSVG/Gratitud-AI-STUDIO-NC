'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Expand } from 'lucide-react';
import { ESPACIO_PHOTOS } from '@/lib/data/espacio-photos';
import { PhotoLightbox } from '@/components/shared/PhotoLightbox';

/**
 * Collage asimétrico del Espacio de Gratitud Coffee en la home: tres fotos
 * enmarcadas como polaroids, levemente giradas. Cualquiera abre el visor,
 * que recorre con flechas y miniaturas todas las fotos del espacio.
 */
const COLLAGE = [
  {
    index: 0,
    caption: 'El salón de encuentro',
    frameClassName: 'col-span-2 -rotate-[0.6deg] hover:rotate-0',
    imageClassName: 'object-cover object-center',
    aspectClassName: 'aspect-[16/10]',
  },
  {
    index: 1,
    caption: 'Encuentros con música',
    frameClassName: '-rotate-2 hover:rotate-0 sm:translate-y-1',
    imageClassName: 'object-cover object-top',
    aspectClassName: 'aspect-[3/4]',
  },
  {
    index: 2,
    caption: 'La mesa de trabajo',
    frameClassName: 'rotate-[1.6deg] hover:rotate-0 sm:translate-y-5',
    imageClassName: 'object-cover object-center',
    aspectClassName: 'aspect-[4/3]',
  },
];

export function EspacioGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:gap-5 pb-3">
        {COLLAGE.map((entry) => {
          const item = ESPACIO_PHOTOS[entry.index];
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(entry.index)}
              aria-label={`Ampliar fotografía: ${item.alt}`}
              className={`group relative bg-white p-2 pb-3 shadow-[0_2px_10px_rgba(38,34,28,0.10)] border border-[#E9E2D2] transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#856632] ${entry.frameClassName}`}
            >
              <div className={`relative w-full overflow-hidden bg-[#EFECE3] ${entry.aspectClassName}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className={`${entry.imageClassName} transition-transform duration-500 group-hover:scale-[1.03]`}
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#26221C] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
              </div>
              <span className="block pt-2 text-center text-xs font-medium text-[#56554E]">
                {entry.caption}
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
