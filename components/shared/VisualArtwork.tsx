import React from 'react';
import Image from 'next/image';
import { VISUAL_ARTWORK, VisualArt, VisualArtId } from '@/lib/visual-assets';

export function VisualArtwork({
  name,
  className = '',
  priority = false,
}: {
  name: VisualArtId;
  className?: string;
  priority?: boolean;
}) {
  const asset: VisualArt = VISUAL_ARTWORK[name];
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
  return (
    <div className={`visual-art ${className}`} aria-hidden="true" data-visual-asset={name}>
      <Image
        src={asset.src}
        alt=""
        width={asset.width}
        height={asset.height}
        sizes="(max-width: 700px) 90vw, 640px"
        priority={priority}
        loading="eager"
        unoptimized
        className="h-auto w-full object-contain engraving-knockout"
      />
    </div>
  );
}
