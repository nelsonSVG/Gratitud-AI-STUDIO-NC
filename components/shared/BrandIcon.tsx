import React from 'react';
import Image from 'next/image';

/**
 * Sistema de iconografía de Gratitud Coffee.
 *
 * Dos variantes del mismo lenguaje de dibujo:
 * - `line`: SVG 24x24, trazo uniforme, hereda el color con currentColor.
 *   Se usa de 16 a 32 px, junto a texto y dentro de fichas.
 * - `illustrated`: pictograma PNG de 256 px, trazo grueso.
 *   Se usa de 56 a 96 px, solo en bloques expresivos.
 *
 * Reglas de marca: en Gratitud Coffee siempre naranja #FF6100 (o blanco sobre
 * petróleo). En Almas en Gratitud, dorado #856632. Un pictograma nunca sustituye
 * un icono de acción de Lucide.
 */

export type BrandLineIconName =
  | 'cherry'
  | 'chocolate'
  | 'coffee-bag'
  | 'coffee-beans'
  | 'crema'
  | 'espresso-cup'
  | 'espresso-machine'
  | 'gift'
  | 'grape'
  | 'mountain'
  | 'travel'
  | 'work';

export type BrandPictogramName =
  | BrandLineIconName
  | 'buddha'
  | 'coffee-branch'
  | 'energy'
  | 'incense'
  | 'lotus'
  | 'mandala'
  | 'meditation'
  | 'moon'
  | 'quartz'
  | 'sun'
  | 'tarot'
  | 'delivery'
  | 'pickup'
  | 'order-confirmed'
  | 'cash-on-delivery'
  | 'location'
  | 'whatsapp';

const LINE_ICONS: Record<BrandLineIconName, React.ReactNode> = {
  cherry: (
    <>
      <circle cx="7" cy="17" r="5" />
      <circle cx="17" cy="17" r="5" />
      <path d="M7 12c0-5 5-5 5-10 0 5 5 5 5 10M12 2c4-1 6 1 7 4-4 1-6-1-7-4z" />
    </>
  ),
  chocolate: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="1" />
      <path d="M12 2v20M5 8.7h14M5 15.3h14" />
    </>
  ),
  'coffee-bag': (
    <>
      <path d="M7 3h10l2 18H5L7 3zm0 4h10M7 5h10" />
      <ellipse cx="12" cy="14" rx="3" ry="4" transform="rotate(35 12 14)" />
      <path d="M10 17c3-1 1-5 4-6" />
    </>
  ),
  'coffee-beans': (
    <>
      <ellipse cx="8" cy="8" rx="4" ry="6" transform="rotate(35 8 8)" />
      <path d="M5 13c4-3 0-6 6-10" />
      <ellipse cx="16" cy="16" rx="4" ry="6" transform="rotate(45 16 16)" />
      <path d="M12 20c5-2 1-6 8-8" />
    </>
  ),
  crema: (
    <>
      <ellipse cx="12" cy="12" rx="10" ry="8" />
      <path d="M3 12c3-7 16-5 15 0-1 4-11 5-11 0 0-3 7-3 7 0" />
    </>
  ),
  'espresso-cup': (
    <path d="M4 10h13v4a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6zm13 1h2a3 3 0 0 1 0 6h-3M3 22h18M8 7c-2-2 2-3 0-5m5 5c-2-2 2-3 0-5" />
  ),
  'espresso-machine': (
    <>
      <path d="M7 3h10l1 4-1 10H7L6 7zM6 7h12M7 17h10v4H7zM9 18v3m3-3v3m3-3v3" />
      <rect x="10.5" y="9" width="3" height="4" rx="1.5" />
      <path d="M11 15h2" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="9" width="18" height="4" rx="1" />
      <path d="M5 13v8h14v-8M12 9v12m0-12C3 9 5 1 9 4c2 1 3 5 3 5zm0 0c9 0 7-8 3-5-2 1-3 5-3 5z" />
    </>
  ),
  grape: (
    <>
      <path d="M12 6V2m0 3c4-4 7-2 7-2" />
      <circle cx="8" cy="9" r="3" />
      <circle cx="14" cy="9" r="3" />
      <circle cx="5" cy="14" r="3" />
      <circle cx="11" cy="14" r="3" />
      <circle cx="17" cy="14" r="3" />
      <circle cx="8" cy="19" r="3" />
      <circle cx="14" cy="19" r="3" />
    </>
  ),
  mountain: (
    <>
      <path d="m2 20 7-10 4 6 3-5 6 9zM7 13l2 2 2-2" />
      <circle cx="17" cy="6" r="3" />
    </>
  ),
  travel: (
    <path d="m22 3-7 9 3 8-2 1-5-6-4 3-1 3-2-1 1-4-4-1 1-2 4 1 4-4-7-5 1-2 8 3 8-5z" />
  ),
  work: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V4h8v3M3 12c5 3 13 3 18 0" />
      <rect x="10" y="12" width="4" height="3" rx=".5" />
    </>
  ),
};

interface BrandIconProps {
  name: BrandLineIconName;
  size?: 16 | 20 | 24 | 32;
  className?: string;
  strokeWidth?: number;
  /** Nombre accesible. Si se omite, el icono se marca como decorativo. */
  title?: string;
}

export function BrandIcon({
  name,
  size = 24,
  className = '',
  strokeWidth = 1.5,
  title,
}: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {LINE_ICONS[name]}
    </svg>
  );
}

/** Ajuste óptico por dibujo. El camión es apaisado y ocupa menos masa. */
const PICTOGRAM_OPTICAL_SCALE: Partial<Record<BrandPictogramName, number>> = {
  delivery: 1.2,
};

interface BrandPictogramProps {
  name: BrandPictogramName;
  size?: number;
  className?: string;
  priority?: boolean;
  /** Nombre accesible. Si se omite, el pictograma se marca como decorativo. */
  title?: string;
}

export function BrandPictogram({
  name,
  size = 72,
  className = '',
  priority = false,
  title,
}: BrandPictogramProps) {
  const opticalScale = PICTOGRAM_OPTICAL_SCALE[name];

  return (
    <Image
      src={`/assets/gratitud/iconos/pictogramas/${name}.webp`}
      alt={title ?? ''}
      width={size}
      height={size}
      className={className}
      priority={priority}
      aria-hidden={title ? undefined : 'true'}
      style={opticalScale ? { transform: `scale(${opticalScale})` } : undefined}
    />
  );
}
