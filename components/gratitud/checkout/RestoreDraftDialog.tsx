'use client';

import type { ReactNode } from 'react';
import { ArrowRight, Store, Truck } from 'lucide-react';
import { formatCopFromCents } from '@/lib/funnel/kit-offer';
import { BrandIcon } from '@/components/shared/BrandIcon';
import { BrandDialog, BrandDialogActions } from '@/components/gratitud/BrandDialog';
import { BrandBadgePictogram, brandButtonPrimary, brandButtonQuiet } from '@/components/gratitud/BrandSurface';

function Row({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <li className="flex items-center gap-3 px-3.5 py-2.5">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#FF6100] ring-1 ring-[#EDE6D9]">
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate text-sm text-[#56554E]">{label}</span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-[#20201D]">{value}</span>
    </li>
  );
}

/**
 * Reanudación del borrador.
 *
 * Al volver a la página, el visitante ve un resumen de lo que llevaba antes de
 * seguir. No se restaura en silencio: el pedido se retoma con una decisión
 * explícita. "Empezar de nuevo" no vacía directo; abre la confirmación.
 */
export function RestoreDraftDialog({
  kitCount,
  coffeeName,
  bags,
  upsell,
  pickup,
  city,
  totalCents,
  dropped,
  onResume,
  onStartOver,
}: {
  kitCount: number;
  coffeeName: string;
  bags: number;
  upsell: { name: string; quantity: number } | null;
  pickup: boolean;
  city: string;
  totalCents: number;
  dropped: string[];
  onResume: () => void;
  onStartOver: () => void;
}) {
  const delivery = pickup
    ? 'Recogida en Gratitud'
    : city.trim()
      ? `Envío a ${city.trim()}`
      : 'Envío a domicilio';

  return (
    <BrandDialog
      id="checkout-restore-title"
      icon={<BrandBadgePictogram name="gift" />}
      eyebrow="Pedido guardado"
      title="Retomamos tu pedido"
      description="Lo dejaste a medias en este dispositivo. Esto es lo que llevabas."
      onClose={onResume}
      footer={
        <BrandDialogActions>
          <button type="button" onClick={onResume} className={brandButtonPrimary}>
            Retomar mi pedido
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button type="button" onClick={onStartOver} className={brandButtonQuiet}>
            Empezar de nuevo
          </button>
        </BrandDialogActions>
      }
    >
      <ul className="divide-y divide-[#EDE6D9] rounded-2xl border border-[#EDE6D9] bg-[#FBF8F1]">
        <Row
          icon={<BrandIcon name="espresso-machine" size={16} strokeWidth={1.6} />}
          label={`Kit Navidad · ${coffeeName}`}
          value={`${kitCount} ${kitCount === 1 ? 'kit' : 'kits'}`}
        />
        {bags > 0 && (
          <Row
            icon={<BrandIcon name="coffee-bag" size={16} strokeWidth={1.6} />}
            label={bags === 1 ? 'Bolsa adicional' : 'Bolsas adicionales'}
            value={String(bags)}
          />
        )}
        {upsell && (
          <Row
            icon={<BrandIcon name="gift" size={16} strokeWidth={1.6} />}
            label={`Oferta · ${upsell.name}`}
            value={String(upsell.quantity)}
          />
        )}
        <Row
          icon={
            pickup ? (
              <Store className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Truck className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            )
          }
          label="Entrega"
          value={delivery}
        />
      </ul>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-[#56554E]">Total de productos</p>
        <p className="text-xl font-bold tabular-nums text-[#FF6100]">{formatCopFromCents(totalCents)}</p>
      </div>

      {dropped.length > 0 && (
        <p className="mt-3 text-[13px] leading-snug text-[#8A6D1F]">
          Quitamos {dropped.join(', ')} porque ya no está disponible en el catálogo.
        </p>
      )}
    </BrandDialog>
  );
}
