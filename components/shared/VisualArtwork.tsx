'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { VISUAL_ARTWORK, VisualArt, VisualArtId } from '@/lib/visual-assets';

export function VisualArtwork({
  name,
  className = '',
  priority = false,
  variant = 'default',
  expandable = false,
}: {
  name: VisualArtId;
  className?: string;
  priority?: boolean;
  variant?: 'default' | 'white';
  expandable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const asset: VisualArt = VISUAL_ARTWORK[name];

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!asset.src) {
    return (
      <figure className={`visual-art-pending ${className}`} data-visual-asset={name}>
        <div role="img" aria-label={asset.alt} className="visual-art-pending-space" />
        {process.env.NODE_ENV !== 'production' ? (
          <figcaption>
            Ilustración pendiente · {asset.promptId}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  const isWhite = variant === 'white';
  const imgClass = isWhite
    ? 'h-auto w-full object-contain'
    : 'h-auto w-full object-contain engraving-knockout';

  if (!expandable) {
    return (
      <div className={`visual-art ${className}`} data-visual-asset={name}>
        <Image
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 700px) 90vw, 640px"
          priority={priority}
          loading="eager"
          unoptimized
          className={imgClass}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Ampliar ilustración: ${asset.alt}`}
        data-visual-asset={name}
        className={`group relative block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C24600] rounded-[16px] ${className}`}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 700px) 90vw, 640px"
          priority={priority}
          loading="eager"
          unoptimized
          className={`${imgClass} transition-transform duration-200 group-hover:scale-[1.02]`}
        />
        <span
          aria-hidden="true"
          className={`absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full border opacity-0 group-hover:opacity-100 transition-opacity ${
            isWhite
              ? 'bg-[#092A3C]/85 border-white/30 text-white'
              : 'bg-white/90 border-[#DDD8CE] text-[#20201D]'
          }`}
        >
          <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} />
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={asset.alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-[22px] border p-6 sm:p-10 shadow-2xl ${
              isWhite
                ? 'bg-[#0D3A52] border-white/20 text-[#F8F7F2]'
                : 'bg-[#F8F7F2] border-[#DDD8CE] text-[#20201D]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar vista ampliada"
              className={`absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                isWhite
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-[#DDD8CE] bg-white text-[#20201D] hover:border-[#C24600]'
              }`}
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
            </button>

            <div className="mx-auto max-w-lg">
              <Image
                src={asset.src}
                alt={asset.alt}
                width={asset.width}
                height={asset.height}
                unoptimized
                className={imgClass}
              />
            </div>

            <p
              className={`mt-4 text-center text-xs sm:text-sm ${
                isWhite ? 'text-[#DFEAEE]' : 'text-[#56554E]'
              }`}
            >
              {asset.alt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
