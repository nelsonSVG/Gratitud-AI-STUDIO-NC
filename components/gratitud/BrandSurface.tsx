import type { ReactNode } from 'react';
import { BrandPictogram, type BrandPictogramName } from '@/components/shared/BrandIcon';

/**
 * Superficie de marca para diálogos y tarjetas de Gratitud Coffee.
 *
 * Una sola receta visual, aprobada por el usuario el 10 de diciembre de 2026:
 * papel cálido, cabecera con un degradado muy suave, insignia naranja con el
 * pictograma en blanco, símbolo Phi como marca de agua y botones de una sola
 * línea. Los valores viven aquí para que ningún diálogo o tarjeta los reescriba.
 *
 * Iconografía: pictograma de la galería en la insignia (32 px o más); icono de
 * línea de marca o Lucide junto a texto; Lucide para acciones (cerrar, flechas,
 * más, menos). WhatsApp usa su glifo oficial `WhatsAppIcon` a tamaños pequeños.
 */

/** Cabecera cálida: naranja muy tenue que se funde con el papel. */
export const BRAND_WARM_SURFACE =
  'bg-[radial-gradient(135%_125%_at_82%_0%,#FFF0E2_0%,#FDF7ED_58%,#FFFDF9_100%)]';

/** Sobretítulo de estado. Nombra un estado (pedido guardado, falta un dato); nunca es adorno. */
export const BRAND_EYEBROW = 'text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A4B00]';

export const brandButtonPrimary =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF6100] px-6 text-[15px] font-semibold leading-none text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]';

export const brandButtonSecondary =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E4E2DC] bg-white px-6 text-[15px] font-semibold leading-none text-[#56554E] transition hover:bg-[#FAF7F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9C2B4]';

export const brandButtonQuiet =
  'inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold text-[#56554E] underline underline-offset-4 transition hover:text-[#20201D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9C2B4]';

/** Símbolo Phi de Gratitud como marca de agua, en la esquina superior derecha. */
export function BrandWatermark({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -right-8 -top-14 h-48 w-36 rotate-[12deg] bg-contain bg-center bg-no-repeat opacity-[0.08] ${className}`}
      style={{ backgroundImage: 'url(/assets/gratitud/logos/SIMBOLO_3_585aa869.svg)' }}
    />
  );
}

/** Insignia naranja. Recibe un pictograma de marca en blanco o un icono de estado. */
export function BrandBadge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF6100] text-white ${className}`}>
      {children}
    </span>
  );
}

/** Pictograma de la galería en blanco, listo para la insignia naranja. */
export function BrandBadgePictogram({ name, size = 34 }: { name: BrandPictogramName; size?: number }) {
  return <BrandPictogram name={name} size={size} className="brightness-0 invert" />;
}
