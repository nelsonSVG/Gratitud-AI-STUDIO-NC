'use client';

import {useState} from 'react';
import {CreditCard, Landmark} from 'lucide-react';
import {BRAND_INFO, SCHEDULE_INFO, formatCOP} from '@/lib/almas/magia-data';
import type {Pricing} from '@/lib/almas/settings';
import PaymentDialog, {type PaymentMode} from '@/components/almas/magia/PaymentDialog';
import {StarDivider} from '@/components/almas/magia/SacredMarks';
import {trackOwnEvent} from '@/lib/almas/own-analytics';

export default function EnrollmentSection({wompiEnabled, pricing}: {wompiEnabled: boolean; pricing: Pricing}) {
  const [mode, setMode] = useState<PaymentMode>(null);

  return (
    <section id="inscripcion" className="border-b border-[#E6E0D6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StarDivider className="mb-4 text-[#C74700]" />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#232322] sm:text-5xl [text-wrap:balance]">
            Precios e inscripción
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[#52504C]">
            Elige cómo quieres pagar. Wompi es el pago en línea; Bre-B es la transferencia directa.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#E2DCD0] bg-white p-6 sm:p-8 lg:col-span-7">
            <dl className="divide-y divide-[#F0ECE4]">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <dt className="text-base font-semibold text-[#232322]">Una clase</dt>
                  <dd className="text-[13px] text-[#66635E]">1 sesión en vivo</dd>
                </div>
                <dd className="shrink-0 whitespace-nowrap text-xl font-bold text-[#232322] tabular-nums">
                  {formatCOP(pricing.sessionPrice)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <dt className="text-base font-semibold text-[#232322]">Dos pagos</dt>
                  <dd className="text-[13px] text-[#66635E]">Cuatro sesiones por pago</dd>
                </div>
                <dd className="shrink-0 whitespace-nowrap text-xl font-bold text-[#232322] tabular-nums">
                  {formatCOP(pricing.halfPrice)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <dt className="text-base font-semibold text-[#232322]">Programa completo</dt>
                  <dd className="text-[13px] text-[#66635E]">Las 8 sesiones</dd>
                </div>
                <dd className="shrink-0 whitespace-nowrap text-2xl font-bold text-[#C74700] tabular-nums">
                  {formatCOP(pricing.fullPrice)}
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-[#575551]">
              Estos son precios base. En Wompi se añaden servicio y procesamiento; verás el total antes de continuar.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => { trackOwnEvent('checkout_opened'); setMode('wompi'); }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C74700] px-5 text-base font-semibold text-white transition-colors hover:bg-[#A83B00]"
              >
                <CreditCard className="h-5 w-5" aria-hidden="true" />
                Pagar con Wompi
              </button>
              <button
                type="button"
                onClick={() => { trackOwnEvent('checkout_breb_open'); setMode('breb'); }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#D7D0C5] bg-white px-5 text-base font-semibold text-[#2D2D2C] transition-colors hover:border-[#C74700] hover:text-[#C74700]"
              >
                <Landmark className="h-5 w-5" aria-hidden="true" />
                Transferir por Bre-B
              </button>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#6B6862]">
              Pago seguro con Wompi. También puedes transferir por Bre-B y enviar el comprobante por WhatsApp.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2DCD0] bg-[#F5F1EA]/70 p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-serif text-2xl font-semibold text-[#232322]">Fecha y formato</h3>
            <dl className="mt-4 space-y-3 text-[15px]">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B6862]">Inicio</dt>
                <dd className="mt-0.5 font-semibold text-[#232322]">{SCHEDULE_INFO.expectedDate}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B6862]">Horario</dt>
                <dd className="mt-0.5 text-[#3B3A37]">
                  {SCHEDULE_INFO.expectedTime} · {SCHEDULE_INFO.timeStatusLabel}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B6862]">Modalidad</dt>
                <dd className="mt-0.5 text-[#3B3A37]">
                  {SCHEDULE_INFO.modality} por {SCHEDULE_INFO.platform}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B6862]">Duración</dt>
                <dd className="mt-0.5 text-[#3B3A37]">
                  {SCHEDULE_INFO.durationSummary} · {SCHEDULE_INFO.cadence}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {mode && (
        <PaymentDialog
          mode={mode}
          onClose={() => setMode(null)}
          wompiEnabled={wompiEnabled}
          pricing={pricing}
          breBKey={BRAND_INFO.breBKey}
        />
      )}
    </section>
  );
}
