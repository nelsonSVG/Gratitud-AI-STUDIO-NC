'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Info, MapPin, Minus, Plus } from 'lucide-react';
import { BrandPictogram } from '@/components/shared/BrandIcon';
import { buildWhatsAppUrl } from '@/lib/links';
import { VENUE } from '@/lib/venue';
import {
  GRIND_OPTIONS,
  KIT_BUMP,
  KIT_NAVIDAD,
  buildKitOrderMessage,
  formatCop,
  formatCopSpoken,
  kitOrderTotalCents,
  type FulfillmentMethod,
  type GrindOptionId,
} from '@/lib/data/kit-navidad';

const FULFILLMENT_OPTIONS: {
  id: FulfillmentMethod;
  label: string;
  detail: string;
  pictogram: 'delivery' | 'pickup';
}[] = [
  {
    id: 'shipping',
    label: 'Envío a domicilio',
    detail: 'Pago contra entrega. Cobertura nacional.',
    pictogram: 'delivery',
  },
  {
    id: 'pickup',
    label: 'Recogida en Gratitud',
    detail: 'Cra. 82 #23D-23, Modelia, Bogotá. Sin costo.',
    pictogram: 'pickup',
  },
];

export function KitNavidadOrderPanel() {
  const [quantity, setQuantity] = useState(1);
  const [grind, setGrind] = useState<GrindOptionId>('grano');
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('shipping');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [extraBag, setExtraBag] = useState(false);

  const totalCents = kitOrderTotalCents({ quantity, extraBag });
  const pickup = fulfillment === 'pickup';
  const ready = pickup || (city.trim().length > 1 && address.trim().length > 5);

  const whatsappUrl = buildWhatsAppUrl(
    buildKitOrderMessage({
      quantity,
      grind,
      fulfillment,
      city,
      address,
      extraBag,
    }),
  );

  return (
    <div className="rounded-[26px] border border-[#E4E2DC] bg-white p-6 sm:p-8 shadow-[0_18px_50px_rgba(32,32,29,0.06)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#444444]">
        Por solo
      </p>
      <p
        className="mt-1 font-gratitud-display text-[2.75rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-[#FF6100] tabular-nums sm:text-[3.4rem]"
        aria-label={formatCopSpoken(totalCents)}
      >
        {formatCop(totalCents)}
      </p>
      <p className="mt-2 text-sm text-[#5A5A56]">
        Incluye: {KIT_NAVIDAD.includes[0].title} y {KIT_NAVIDAD.includes[1].title}
        {extraBag ? ` · ${KIT_BUMP.label.toLowerCase()}` : ''}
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
                  <Image
                    src={
                      option.id === 'grano'
                        ? '/assets/gratitud/iconos/preparacion/coffee-beans.webp'
                        : '/assets/gratitud/iconos/preparacion/coffee-ground.webp'
                    }
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    aria-hidden="true"
                    className={`mt-0.5 h-7 w-7 shrink-0 transition-opacity ${checked ? '' : 'opacity-65 grayscale'}`}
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

        <fieldset className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F5] p-3">
          <legend className="px-1 text-sm font-semibold text-[#20201D]">¿Le sumas otra bolsa?</legend>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={extraBag}
              onChange={(event) => setExtraBag(event.target.checked)}
              className="mt-1 h-4 w-4 accent-[#FF6100]"
            />
            <span>
              <span className="block text-sm font-medium text-[#20201D]">
                {KIT_BUMP.label} · +{formatCop(KIT_BUMP.priceCents)}
              </span>
              <span className="block text-xs leading-relaxed text-[#5A5A56]">{KIT_BUMP.detail}</span>
            </span>
          </label>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-[#20201D]">¿Cómo quieres recibirlo?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {FULFILLMENT_OPTIONS.map((option) => {
              const checked = fulfillment === option.id;
              return (
                <label
                  key={option.id}
                  className={`relative flex min-h-11 cursor-pointer flex-col rounded-xl border p-4 transition-colors ${
                    checked
                      ? 'border-[#FF6100] bg-[#FFF6F0]'
                      : 'border-[#E4E2DC] bg-white hover:bg-[#FAF9F5]'
                  }`}
                >
                  <input
                    type="radio"
                    name="entrega"
                    value={option.id}
                    checked={checked}
                    onChange={() => setFulfillment(option.id)}
                    className="absolute right-3 top-3 h-4 w-4 accent-[#FF6100]"
                  />
                  <BrandPictogram name={option.pictogram} size={40} title="" />
                  <span className="mt-2 block text-sm font-medium text-[#20201D]">{option.label}</span>
                  <span className="mt-0.5 block pr-6 text-xs leading-relaxed text-[#5A5A56]">
                    {option.detail}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {pickup ? (
          <div className="rounded-xl border border-[#E4E2DC] bg-[#F6F5F0] p-4">
            <p className="text-sm font-semibold text-[#20201D]">{VENUE.address}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#5A5A56]">
              Coordinamos día y hora por WhatsApp. El pago se acuerda al recoger el kit.
            </p>
            <a
              href={VENUE.mapsSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-[#FF6100] hover:underline"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Cómo llegar
            </a>
          </div>
        ) : (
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
              <label htmlFor="kit-direccion" className="text-sm font-semibold text-[#20201D]">
                Dirección de entrega
              </label>
              <input
                id="kit-direccion"
                type="text"
                autoComplete="street-address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="Calle 00 #00-00, apto 000"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#E4E2DC] bg-white px-3 text-sm text-[#20201D] outline-none transition-colors focus:border-[#FF6100]"
              />
            </div>
          </div>
        )}
      </div>

      {ready ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="oryzo-pill-cta mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 px-6 py-3.5 text-sm"
        >
          Confirmar pedido por WhatsApp
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </a>
      ) : (
        <span className="mt-6 inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-[#E4E2DC] px-6 py-3.5 text-sm font-semibold text-[#8A857C]">
          Confirmar pedido por WhatsApp
        </span>
      )}

      <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#5A5A56]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
        {pickup
          ? 'Recoges en Gratitud Coffee sin costo. Confirmamos el día y el horario por WhatsApp.'
          : ready
            ? 'No se cobra en línea. Confirmamos el costo del envío y la forma de pago por WhatsApp.'
            : 'Completa ciudad y dirección para continuar.'}
      </p>
    </div>
  );
}
