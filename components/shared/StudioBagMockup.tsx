'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import { BagFinish, LabelConfig } from '@/lib/types';
import { buildLabelSvg } from '@/lib/label-svg';
import { ASSETS } from '@/lib/links';

interface StudioBagMockupProps {
  labelConfig: LabelConfig;
  finish: BagFinish;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const FINISH_META: Record<
  BagFinish,
  {
    name: string;
    photoSrc: string;
    grommetX: number;
    grommetY: number;
  }
> = {
  'azul-petroleo': {
    name: 'Azul petróleo',
    photoSrc: ASSETS.generated.bagAzul,
    grommetX: 84,
    grommetY: 102,
  },
  transparente: {
    name: 'Transparente',
    photoSrc: ASSETS.generated.bagTransparente,
    grommetX: 83,
    grommetY: 123,
  },
  'navidad-rojo': {
    name: 'Edición Navidad',
    photoSrc: ASSETS.generated.bagNavidad,
    grommetX: 94,
    grommetY: 114,
  },
};

/**
 * Empaque fotográfico de estudio generado + capa superior de etiqueta SVG independiente.
 * La etiqueta muestra únicamente datos sanitizados del catálogo (sin CREATOR ni FARM).
 */
export function StudioBagMockup({
  labelConfig,
  finish,
  size = 'md',
  className = '',
}: StudioBagMockupProps) {
  const meta = FINISH_META[finish];
  const labelSvgMarkup = useMemo(() => buildLabelSvg(labelConfig), [labelConfig]);

  const dimensions =
    size === 'sm'
      ? 'w-40 sm:w-44 aspect-[3/4]'
      : size === 'lg'
        ? 'w-64 sm:w-72 aspect-[3/4]'
        : 'w-48 sm:w-52 aspect-[3/4]';

  const imgSizes =
    size === 'sm'
      ? '176px'
      : size === 'lg'
        ? '(max-width: 640px) 256px, 288px'
        : '208px';

  const holeX = 140;
  const holeY = 147;
  const ctrlX = Math.round((meta.grommetX + holeX) / 2 + 12);
  const ctrlY = Math.round((meta.grommetY + holeY) / 2 - 4);
  const cordPath = `M${meta.grommetX} ${meta.grommetY} Q${ctrlX} ${ctrlY} ${holeX} ${holeY}`;

  return (
    <div
      className={`relative select-none flex items-center justify-center rounded-xl overflow-hidden ${dimensions} ${className}`}
      data-testid="studio-bag-mockup"
      data-finish={finish}
    >
      {/* Capa 1: Fotografía de estudio limpia del empaque */}
      <Image
        src={meta.photoSrc}
        alt={`Empaque ${meta.name} para ${labelConfig.commercialReference}`}
        fill
        sizes={imgSizes}
        className="object-cover"
        referrerPolicy="no-referrer"
      />

      {/* Capa 2: Etiqueta SVG independiente superpuesta */}
      <div
        className="absolute left-[10%] top-[34%] w-[44%] aspect-[60/95] -rotate-[6deg] origin-top-right rounded-[3px] overflow-hidden bg-white shadow-[0_10px_22px_rgba(0,0,0,0.22)] ring-1 ring-black/10 transition-transform duration-300"
        aria-hidden="true"
      >
        <div
          className="w-full h-full [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
          dangerouslySetInnerHTML={{ __html: labelSvgMarkup }}
        />
      </div>

      {/* Capa 3: Cordón trenzado conectando el ojal metálico real con la perforación de la etiqueta */}
      <svg
        viewBox="0 0 300 400"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <path
          d={cordPath}
          fill="none"
          stroke="#5F564B"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d={cordPath}
          fill="none"
          stroke="#DED6C8"
          strokeWidth="1.4"
          strokeDasharray="2 3"
          strokeLinecap="round"
        />
        <circle cx={holeX} cy={holeY} r="2.2" fill="#2A2927" />
      </svg>
    </div>
  );
}
