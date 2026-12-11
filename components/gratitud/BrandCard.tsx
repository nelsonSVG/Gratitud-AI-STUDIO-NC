import type { ReactNode } from 'react';
import { BRAND_EYEBROW, BRAND_WARM_SURFACE, BrandBadge, BrandWatermark } from './BrandSurface';

/**
 * Tarjeta de marca de Gratitud Coffee.
 *
 * Es la misma receta del diálogo (`BrandDialog`) llevada al contenido de la
 * página: insignia naranja con pictograma, papel cálido, símbolo Phi de marca de
 * agua y una sola acción por línea.
 *
 * - `stacked`: cabecera cálida arriba. Para bloques que abren un paso.
 * - `inline`: insignia a la izquierda y texto al lado. Para datos del pedido.
 *
 * El sobretítulo es opcional y solo se usa cuando nombra un estado.
 */
export function BrandCard({
  id,
  icon,
  eyebrow,
  title,
  description,
  layout = 'stacked',
  aside,
  children,
  footer,
  className = '',
  titleAs: Title = 'h2',
  ariaLive,
}: {
  id?: string;
  icon?: ReactNode;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  layout?: 'stacked' | 'inline';
  /** Contenido a la derecha del título (por ejemplo el precio). */
  aside?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
  titleAs?: 'h2' | 'h3';
  ariaLive?: 'polite';
}) {
  const sectionProps = {
    id,
    'aria-labelledby': id,
    'aria-live': ariaLive,
  } as const;

  if (layout === 'inline') {
    return (
      <section
        {...sectionProps}
        className={`relative overflow-hidden rounded-[18px] ${BRAND_WARM_SURFACE} ring-1 ring-[#EFE5D6] ${className}`}
      >
        <BrandWatermark className="-right-10 -top-24 h-44 w-36" />
        <div className="relative flex items-center gap-3.5 p-4">
          {icon ? <BrandBadge className="h-14 w-14">{icon}</BrandBadge> : null}
          <div className="min-w-0 flex-1">
            {eyebrow ? <p className={BRAND_EYEBROW}>{eyebrow}</p> : null}
            <Title id={id} className="mt-1 text-base font-bold leading-tight text-[#20201D]">
              {title}
            </Title>
            {description ? (
              <div className="mt-1 text-base leading-relaxed text-[#56554E]">{description}</div>
            ) : null}
            {children}
          </div>
          {aside}
        </div>
        {footer ? (
          <div className="relative border-t border-[#EDE6D9] px-4 py-3">{footer}</div>
        ) : null}
      </section>
    );
  }

  return (
    <section
      {...sectionProps}
      className={`overflow-hidden rounded-[22px] bg-[#FFFDF9] ring-1 ring-[#E8E1D3] ${className}`}
    >
      <header
        className={`relative overflow-hidden ${BRAND_WARM_SURFACE} px-5 pb-4 pt-5 sm:px-6 sm:pb-5`}
      >
        <BrandWatermark />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              {icon ? <BrandBadge>{icon}</BrandBadge> : null}
              {eyebrow ? <p className={BRAND_EYEBROW}>{eyebrow}</p> : null}
            </div>
            <Title
              id={id}
              className="mt-3 text-balance text-xl font-bold leading-tight text-[#20201D] sm:text-2xl"
            >
              {title}
            </Title>
            {description ? (
              <p className="mt-1.5 text-base leading-relaxed text-[#56554E]">{description}</p>
            ) : null}
          </div>
          {aside}
        </div>
      </header>
      {children ? <div className="p-5 sm:px-6 sm:pt-4">{children}</div> : null}
      {footer ? (
        <div className={`border-t border-[#EDE6D9] px-5 py-4 sm:px-6 ${children ? '' : 'border-t-0'}`}>
          {footer}
        </div>
      ) : null}
    </section>
  );
}
