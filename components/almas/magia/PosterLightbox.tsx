'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {X, ZoomIn} from 'lucide-react';

const POSTER = 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/afiches/Cartel_mi_stico_del_curso_Magia_I_f6984f72.png';

export default function PosterLightbox() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ver el afiche del curso en grande"
        className="group relative block w-full overflow-hidden rounded-[20px] border border-[#E7D9C6] bg-[#1A1612] shadow-[0_30px_80px_rgba(48,37,30,0.28)]"
      >
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={POSTER}
            alt="Afiche del Curso de Magia I con Felipe Trujillo"
            fill
            priority
            sizes="(max-width: 640px) 320px, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          Ver afiche
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Afiche del curso"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar afiche"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative" onClick={(event) => event.stopPropagation()}>
            <Image
              src={POSTER}
              alt="Afiche del Curso de Magia I"
              width={1024}
              height={1536}
              className="h-auto max-h-[90dvh] w-auto max-w-[90vw] rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
