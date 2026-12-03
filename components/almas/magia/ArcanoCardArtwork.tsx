import Image from 'next/image';
import {arcanoImage, type ArcanoEntry} from '@/lib/almas/arcanos-data';

interface ArcanoCardArtworkProps {
  arcano: ArcanoEntry;
  calculatedNumber?: number;
  priority?: boolean;
}

export default function ArcanoCardArtwork({arcano, priority = false}: ArcanoCardArtworkProps) {
  return (
    <figure className="mx-auto w-full max-w-[280px]">
      <div className="overflow-hidden rounded-2xl border border-[#3A3150] bg-[#171022] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
        <Image
          src={arcanoImage(arcano.guideNumber)}
          alt={`Carta ${arcano.name} del tarot Rider-Waite 1909`}
          width={417}
          height={700}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-2 text-center text-[11px] text-[#9C93AC]">
        {arcano.name} · Rider-Waite 1909
      </figcaption>
    </figure>
  );
}
