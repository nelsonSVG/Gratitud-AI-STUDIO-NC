'use client';

import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatCopFromCents } from '@/lib/funnel/kit-offer';
import { BrandDialog, BrandDialogActions } from '@/components/gratitud/BrandDialog';
import { BrandBadgePictogram, brandButtonPrimary, brandButtonQuiet } from '@/components/gratitud/BrandSurface';

/**
 * Reanudación del borrador.
 *
 * Al volver a la página, el visitante ve un resumen de lo que llevaba antes de
 * seguir. No se restaura en silencio: el pedido se retoma con una decisión
 * explícita. "Empezar de nuevo" no vacía directo; abre la confirmación.
 */
export function RestoreDraftDialog({
  products,
  pickup,
  city,
  totalCents,
  dropped,
  onResume,
  onStartOver,
}: {
  products: ReactNode;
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
      eyebrow=""
      centered
      size="md"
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
      {products}
      <p className="mt-4 text-base text-[#56554E]">Entrega: {delivery}</p>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="text-base font-semibold text-[#56554E]">Total de productos</p>
        <p className="text-xl font-bold tabular-nums text-[#FF6100]">{formatCopFromCents(totalCents)}</p>
      </div>

      {dropped.length > 0 && (
        <p className="mt-3 text-sm leading-relaxed text-[#56554E]">
          Quitamos {dropped.join(', ')} porque ya no está disponible en el catálogo.
        </p>
      )}
    </BrandDialog>
  );
}
