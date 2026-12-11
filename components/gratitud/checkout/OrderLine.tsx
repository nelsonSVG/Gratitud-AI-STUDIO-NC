'use client';

import { X } from 'lucide-react';
import type { CartLine } from '@/lib/funnel/cart';
import { formatCopFromCents, grindLabel, type GrindId } from '@/lib/funnel/kit-offer';
import type { FunnelCoffee } from '@/lib/funnel/types';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GrindToggle } from './GrindToggle';
import { QuantityStepper } from './QuantityStepper';

/**
 * Línea editable del pedido: bolsas adicionales y oferta aceptada.
 *
 * El kit base tiene su propia ficha porque también muestra el cambio de café.
 * Con `readOnly` se convierte en resumen estático para un pedido ya guardado.
 */
export function OrderLine({
  line,
  coffee,
  title,
  detail,
  max,
  onQuantity,
  onRemove,
  onGrind,
  compact = false,
  readOnly = false,
}: {
  line: CartLine;
  coffee?: FunnelCoffee;
  title: string;
  detail: string;
  max: number;
  onQuantity: (next: number) => void;
  onRemove: () => void;
  onGrind?: (grind: GrindId) => void;
  compact?: boolean;
  readOnly?: boolean;
}) {
  const thumbnail = compact ? 'h-16 w-16' : 'h-20 w-20 sm:h-24 sm:w-24';

  return (
    <div className="flex items-start gap-3">
      <span className={`flex ${thumbnail} shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F3F1EA] p-2`}>
        {coffee ? (
          <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="sm" className="w-full" />
        ) : (
          <span aria-hidden="true" className="h-full w-full rounded-lg bg-[#E9E5DA]" />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className={`${compact ? 'text-base' : 'text-lg'} font-semibold leading-tight`}>{title}</p>
          <p className={`${compact ? 'text-base' : 'text-lg'} font-semibold tabular-nums`}>
            {formatCopFromCents(line.totalCents)}
          </p>
        </div>
        <p className="mt-1 text-sm leading-relaxed text-[#56554E]">{detail}</p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {readOnly ? (
            <p className="text-sm font-semibold text-[#56554E]">
              {line.quantity} {line.quantity === 1 ? 'unidad' : 'unidades'}
              {grindLabel(line.grind) ? ` · ${grindLabel(line.grind)}` : ''}
            </p>
          ) : (
            <>
              {onGrind && (
                <GrindToggle
                  value={line.grind ?? 'grano'}
                  onChange={onGrind}
                  label={title}
                />
              )}
              <div className="ml-auto flex items-center gap-1.5">
                <QuantityStepper
                  value={line.quantity}
                  min={1}
                  max={max}
                  onDecrease={() => onQuantity(line.quantity - 1)}
                  onIncrease={() => onQuantity(line.quantity + 1)}
                  label={title}
                  size={compact ? 'sm' : 'md'}
                />
                <button
                  type="button"
                  onClick={onRemove}
                  aria-label={`Quitar ${title} del pedido`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E4E2DC] text-[#8A857C] transition-colors hover:border-[#D9C7B8] hover:bg-[#FFF1EA] hover:text-[#8A4B00]"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
