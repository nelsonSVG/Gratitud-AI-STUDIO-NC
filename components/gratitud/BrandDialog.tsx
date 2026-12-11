'use client';

import { useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { BRAND_EYEBROW, BrandBadge } from './BrandSurface';
import { useModalBehavior } from './useModalBehavior';

/**
 * Diálogo de marca de Gratitud Coffee.
 *
 * Todo lo que interrumpe al visitante usa este marco: aviso de datos
 * faltantes, confirmación de vaciar, reanudación del borrador y el selector de
 * café. Cabecera cálida con insignia y símbolo Phi de marca de agua, título
 * corto y acciones apiladas para que ninguna etiqueta se parta en dos líneas.
 *
 * Solo el diálogo de encima responde al teclado. Escape cierra cuando se pasa
 * `onClose` y Tab circula dentro del panel.
 */
export function BrandDialog({
  id,
  icon,
  eyebrow,
  title,
  description,
  onClose,
  closeButton = false,
  closeLabel = 'Cerrar',
  size = 'sm',
  centered = false,
  footer,
  children,
}: {
  /** id del título; el diálogo se anuncia con él. */
  id: string;
  /** Contenido de la insignia naranja: pictograma de marca en blanco o icono de estado. */
  icon: ReactNode;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Escape y, con `closeButton`, el botón de cerrar. */
  onClose?: () => void;
  closeButton?: boolean;
  closeLabel?: string;
  /** `sm` para decisiones (440 px), `md` para listas (560 px). */
  size?: 'sm' | 'md';
  centered?: boolean;
  footer?: ReactNode;
  /** Cuerpo desplazable. */
  children?: ReactNode;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useModalBehavior({ overlayRef, panelRef, onClose });

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#20201D]/55 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={id}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`dialog-in flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[26px] bg-white shadow-[0_30px_70px_-24px_rgba(32,32,29,0.6)] outline-none sm:rounded-[26px] ${
          size === 'md' ? 'max-w-[560px]' : 'max-w-[440px]'
        }`}
      >
        <div className="relative shrink-0 overflow-hidden bg-gradient-to-b from-[#FFF6EE] to-white">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 top-1 h-44 w-36 rotate-[12deg] bg-contain bg-center bg-no-repeat opacity-[0.08] [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]"
            style={{ backgroundImage: 'url(/assets/gratitud/logos/SIMBOLO_3_585aa869.svg)' }}
          />
          <header className="relative px-6 pb-3 pt-6">
          <div className={`relative flex gap-3 ${centered ? 'flex-col items-center text-center' : 'items-center'}`}>
            <BrandBadge>{icon}</BrandBadge>
            <div className="min-w-0 flex-1">
              {eyebrow ? <p className={BRAND_EYEBROW}>{eyebrow}</p> : null}
              <h2 id={id} className={`${eyebrow ? 'mt-1' : ''} text-balance text-[22px] font-bold leading-tight text-[#20201D] sm:text-2xl`}>
                {title}
              </h2>
            </div>
            {closeButton && onClose ? (
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="-mr-2 ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EADFCF] bg-white/70 text-[#56554E] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]"
              >
                <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            ) : null}
          </div>
          </header>
          {description ? (
            <p className={`relative px-6 pt-2 text-base leading-relaxed text-[#56554E] ${centered ? 'text-center' : ''}`}>{description}</p>
          ) : null}
        </div>
        {children ? (
          <div
            className={`brand-dialog-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-4 ${
              footer ? 'pb-2' : 'pb-6'
            }`}
          >
            {children}
          </div>
        ) : null}
        {footer ? <div className={`shrink-0 px-6 pb-6 ${children ? 'pt-3' : 'pt-5'}`}>{footer}</div> : null}
      </div>
    </div>
  );
}

/** Acciones apiladas: un botón por línea, ancho completo. */
export function BrandDialogActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-2">{children}</div>;
}
