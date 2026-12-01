'use client';

import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { BagFinish, LabelConfig } from '@/lib/types';
import {
  OFFICIAL_CARD_QUAD,
  OFFICIAL_MOCKUP_ASSETS,
  OFFICIAL_MOCKUP_WIDTH,
  resolveAllowedBagFinish,
  toCssMatrix3d,
} from '@/lib/mockup-warp';
import { LabelHtmlArtboard } from '@/components/shared/LabelHtmlArtboard';

interface StudioBagMockupProps {
  labelConfig: LabelConfig;
  finish: BagFinish;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  priority?: boolean;
  /** Permite forzar vista previa del empaque solo cuando se prueba explícitamente en admin */
  allowRedOverride?: boolean;
}

const DEFAULT_WIDTH_BY_SIZE: Record<'sm' | 'md' | 'lg', number> = {
  sm: 200,
  md: 270,
  lg: 540,
};

/**
 * Empaque oficial de estudio (PNG transparentes 1426x1103) con mapeo proyectivo exacto
 * (`matrix3d`) sobre el cuadrilátero de la tarjeta blanca colgante.
 * Reglas de marca:
 * - Rojo Navidad: exclusivo PAPAYO Christmas Edition / Navidad.
 * - Transparente: exclusivo Blend Ancestros.
 * - Azul petróleo: resto del catálogo.
 */
export function StudioBagMockup({
  labelConfig,
  finish,
  size = 'md',
  className = '',
  priority = false,
  allowRedOverride = false,
}: StudioBagMockupProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState<number>(DEFAULT_WIDTH_BY_SIZE[size]);

  const effectiveFinish = useMemo(() => {
    if (allowRedOverride) return finish;
    return resolveAllowedBagFinish(finish, {
      templateStyle: labelConfig.templateStyle,
      edition: labelConfig.edition,
      commercialName: labelConfig.commercialReference,
    }).finish;
  }, [allowRedOverride, finish, labelConfig.commercialReference, labelConfig.edition, labelConfig.templateStyle]);

  const asset = OFFICIAL_MOCKUP_ASSETS[effectiveFinish];

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setStageWidth(w);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const srcW = 300;
  const srcH = Math.round((srcW * (labelConfig.heightMm || 95)) / (labelConfig.widthMm || 60));
  const scale = stageWidth / OFFICIAL_MOCKUP_WIDTH;

  const matrix3dCss = useMemo(
    () => toCssMatrix3d(srcW, srcH, OFFICIAL_CARD_QUAD, scale),
    [srcW, srcH, scale]
  );

  const sizeClass =
    size === 'sm'
      ? 'w-full max-w-[230px] aspect-[1426/1103]'
      : size === 'lg'
        ? 'w-full max-w-[560px] aspect-[1426/1103]'
        : 'w-full max-w-[300px] aspect-[1426/1103]';

  const imgSizes =
    size === 'sm'
      ? '(max-width: 640px) 46vw, 230px'
      : size === 'lg'
        ? '(max-width: 768px) 92vw, 560px'
        : '(max-width: 640px) 85vw, 300px';

  return (
    <div
      ref={stageRef}
      className={`relative select-none overflow-hidden ${sizeClass} ${className}`}
      data-testid="studio-bag-mockup"
      data-finish={effectiveFinish}
    >
      {/* Capa 1: Mockup fotográfico oficial (1426x1103 PNG transparente) */}
      <Image
        src={asset.src}
        alt={`Empaque oficial ${asset.name} para ${labelConfig.commercialReference}`}
        fill
        priority={priority}
        sizes={imgSizes}
        className="object-contain"
        referrerPolicy="no-referrer"
      />

      {/* Capa 2: Etiqueta HTML/SVG fiel al PDF proyectada exactamente sobre las 4 esquinas de la tarjeta blanca */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          style={{
            width: `${srcW}px`,
            height: `${srcH}px`,
            transformOrigin: '0 0',
            transform: matrix3dCss,
            // Muesca en esquina superior derecha para que el ojal metálico y el cordón reales permanezcan visibles encima
            clipPath:
              'polygon(0% 0%, 82% 0%, 82% 13%, 100% 13%, 100% 100%, 0% 100%)',
          }}
          className="absolute top-0 left-0 overflow-hidden rounded-[2px] mix-blend-multiply opacity-[0.96]"
        >
          <LabelHtmlArtboard
            config={labelConfig}
            editable={false}
            artboardHostWidth={srcW}
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}
