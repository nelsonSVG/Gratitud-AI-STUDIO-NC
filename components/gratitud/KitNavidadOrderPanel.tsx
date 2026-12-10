'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, Info, Minus, Plus } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/links';
import {
  GRIND_OPTIONS,
  KIT_NAVIDAD,
  buildKitOrderMessage,
  formatCop,
  formatCopSpoken,
  type GrindOptionId,
} from '@/lib/data/kit-navidad';

export function KitNavidadOrderPanel() {
  const [quantity, setQuantity] = useState(1);
  const [grind, setGrind] = useState<GrindOptionId>('grano');
  const [city, setCity] = useState('');
  const [dedication, setDedication] = useState('');

  const totalCents = KIT_NAVIDAD.priceCents * quantity;

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        buildKitOrderMessage({
          quantity,
          grind,
          city,
          dedication,
        }),
      ),
    [quantity, grind, city, dedication],
  );

  return (
    <div className="rounded-[26px] border border-[#E4E2DC] bg-white p-6 sm:p-8 shadow-[0_18px_50px_rgba(32,32,29,0.06)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6100]">
        Por solo
      </p>
      <p
        className="mt-1 font-gratitud-display text-[2.75rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-[#444444] tabular-nums sm:text-[3.4rem]"
        aria-label={formatCopSpoken(totalCents)}
      >
        {formatCop(totalCents)}
      </p>
      <p className="mt-2 text-sm text-[#5A5A56]">
        Incluye: {KIT_NAVIDAD.includes[0].title} y {KIT_NAVIDAD.includes[1].title}
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-semibold text-[#20201D]">Cantidad</span>
            <div className="flex items-center gap-1 rounded-full border border-[#E4E2DC] p-1">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                disabled={quantity <= 1}
                aria-label="Quitar un kit"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#444444] transition-colors hover:bg-[#F6F5F0] disabled:opacity-40"
              >
                <Minus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <span
                className="w-8 text-center text-sm font-semibold tabular-nums text-[#20201D]"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(10, value + 1))}
                disabled={quantity >= 10}
                aria-label="Agregar un kit"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#444444] transition-colors hover:bg-[#F6F5F0] disabled:opacity-40"
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-[#20201D]">Molienda</legend>
          <div className="mt-2 space-y-2">
            {GRIND_OPTIONS.map((option) => {
              const checked = grind === option.id;
              return (
                <label
                  key={option.id}
                  className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${
                    checked
                      ? 'border-[#FF6100] bg-[#FFF6F0]'
                      : 'border-[#E4E2DC] bg-white hover:bg-[#FAF9F5]'
                  }`}
                >
                  <input
                    type="radio"
                    name="molienda"
                    value={option.id}
                    checked={checked}
                    onChange={() => setGrind(option.id)}
                    className="mt-1 h-4 w-4 accent-[#FF6100]"
                  />
                  <span>
                    <span className="block text-sm font-medium text-[#20201D]">{option.label}</span>
                    <span className="block text-xs leading-relaxed text-[#5A5A56]">
                      {option.detail}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="kit-ciudad" className="text-sm font-semibold text-[#20201D]">
              Ciudad de entrega
            </label>
            <input
              id="kit-ciudad"
              type="text"
              autoComplete="address-level2"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Bogotá"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E4E2DC] bg-white px-3 text-sm text-[#20201D] outline-none transition-colors focus:border-[#FF6100]"
            />
          </div>
          <div>
            <label htmlFor="kit-dedicatoria" className="text-sm font-semibold text-[#20201D]">
              Dedicatoria <span className="font-normal text-[#8A857C]">(opcional)</span>
            </label>
            <input
              id="kit-dedicatoria"
              type="text"
              maxLength={80}
              value={dedication}
              onChange={(event) => setDedication(event.target.value)}
              placeholder="Para que nunca te falte café"
              className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E4E2DC] bg-white px-3 text-sm text-[#20201D] outline-none transition-colors focus:border-[#FF6100]"
            />
          </div>
        </div>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="oryzo-pill-cta mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 px-6 py-3.5 text-sm"
      >
        Confirmar pedido por WhatsApp
        <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
      </a>

      <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#5A5A56]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
        No se cobra en línea. Confirmamos disponibilidad, envío y forma de pago por WhatsApp.
      </p>
    </div>
  );
}
