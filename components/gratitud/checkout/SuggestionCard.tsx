'use client';

import { Check, X } from 'lucide-react';
import { formatCopFromCents, type GrindId } from '@/lib/funnel/kit-offer';
import { upsellTitle, type UpsellCopyVariant } from '@/lib/funnel/experiments';
import type { FunnelCoffee } from '@/lib/funnel/types';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { BrandCard } from '@/components/gratitud/BrandCard';
import { BrandBadgePictogram } from '@/components/gratitud/BrandSurface';
import { GrindToggle } from './GrindToggle';
import { QuantityStepper } from './QuantityStepper';

/**
 * Sugerencia de café adicional.
 *
 * Antes de aceptar deja elegir cantidad y molienda. Después de aceptar se
 * queda en la pantalla en modo agregado para subir, bajar o quitar sin salir
 * del paso. Usa la tarjeta de marca: la misma receta que los diálogos.
 */
export function SuggestionCard({
  coffee,
  variant,
  phase,
  quantity,
  grind,
  max,
  accepted,
  onQuantity,
  onGrind,
  onAccept,
  onDecline,
  onRemove,
}: {
  coffee: FunnelCoffee;
  variant: UpsellCopyVariant;
  phase: 'primary' | 'alternative';
  quantity: number;
  grind: GrindId;
  max: number;
  accepted: boolean;
  onQuantity: (next: number) => void;
  onGrind: (grind: GrindId) => void;
  onAccept: () => void;
  onDecline: () => void;
  onRemove: () => void;
}) {
  const headline = phase === 'primary'
    ? upsellTitle(variant, coffee.name)
    : `También te puede gustar ${coffee.name.replace(' · ', ' ')}`;
  const plural = quantity === 1 ? 'bolsa' : 'bolsas';
  const total = coffee.priceCents * quantity;

  return (
    <BrandCard
      id="checkout-suggestion"
      ariaLive="polite"
      icon={<BrandBadgePictogram name="energy" />}
      eyebrow={
        accepted ? (
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            En tu pedido
          </span>
        ) : phase === 'primary' ? (
          'Te sugerimos'
        ) : (
          'Otra opción'
        )
      }
      title={headline}
      aside={
        <p className="shrink-0 text-right text-xl font-extrabold leading-tight tabular-nums text-[#FF6100] sm:text-2xl">
          {accepted ? '' : '+'}{formatCopFromCents(total)}
          <span className="block text-xs font-medium text-[#8A857C]">
            {quantity > 1 ? `${quantity} × ${formatCopFromCents(coffee.priceCents)}` : coffee.presentation}
          </span>
        </p>
      }
      footer={
        accepted ? (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#E4E2DC] px-5 text-base font-semibold text-[#56554E] transition hover:border-[#D9C7B8] hover:bg-[#FFF1EA] hover:text-[#8A4B00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9C2B4]"
          >
            <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            Quitar de mi pedido
          </button>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onAccept}
              className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#FF6100] px-5 text-base font-semibold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100] sm:flex-none"
            >
              {quantity === 1 ? 'Sí, agrégala' : `Agregar ${quantity} ${plural}`}
            </button>
            <button
              type="button"
              onClick={onDecline}
              className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full border border-[#E4E2DC] bg-white px-5 text-base font-semibold text-[#56554E] transition hover:bg-[#FAF9F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9C2B4] sm:flex-none"
            >
              No, gracias
            </button>
          </div>
        )
      }
    >
      <div className="flex items-center gap-4 sm:gap-5">
        <div className="w-24 shrink-0 rounded-[14px] bg-[#F3F1EA] p-2 sm:w-36">
          <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="md" className="w-full" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-base leading-relaxed text-[#56554E]">
            {accepted
              ? `${quantity} ${plural} de este café van en tu pedido, además del que ya incluye el kit.`
              : 'Una bolsa extra para tu kit, además del café que ya incluye.'}
          </p>
          {coffee.notes ? (
            <p className="mt-1.5 text-sm leading-snug text-[#8A857C]">Notas: {coffee.notes}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <GrindToggle value={grind} onChange={onGrind} label={coffee.name} />
        <QuantityStepper
          value={quantity}
          min={1}
          max={max}
          onDecrease={() => onQuantity(Math.max(1, quantity - 1))}
          onIncrease={() => onQuantity(Math.min(max, quantity + 1))}
          label={`${coffee.name} adicional`}
          size="sm"
        />
      </div>
    </BrandCard>
  );
}
