'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { brewIconPath } from '@/lib/note-icons';
import {
  BeanFormat,
  GRIND_TECHNIQUES,
  GrindTechniqueId,
  buildCoffeeOrderWhatsAppUrl,
  formatCoffeeFormatSummary,
  getGrindTechnique,
} from '@/lib/commerce';
import { PublicCoffeeProduct } from '@/lib/types';
import { useCatalogStore } from '@/lib/catalog-store';

interface CoffeeOrderConfiguratorProps {
  coffee: PublicCoffeeProduct;
  variant?: 'full' | 'compact';
}

export function CoffeeOrderConfigurator({
  coffee,
  variant = 'full',
}: CoffeeOrderConfiguratorProps) {
  const { addToOrderBag, setIsBagOpen } = useCatalogStore();
  const [beanFormat, setBeanFormat] = useState<BeanFormat>('en-grano');
  const [grindTechniqueId, setGrindTechniqueId] = useState<GrindTechniqueId>('v60-origami');
  const [quantity, setQuantity] = useState<number>(1);
  const [notes, setNotes] = useState<string>('');
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const selectedTechnique = getGrindTechnique(grindTechniqueId);
  const whatsappUrl = buildCoffeeOrderWhatsAppUrl({
    coffee,
    beanFormat,
    grindTechniqueId: beanFormat === 'molido' ? grindTechniqueId : undefined,
    quantity,
    notes,
  });

  const handleAddToBag = () => {
    addToOrderBag({
      productType: 'coffee',
      productId: coffee.id,
      title: coffee.commercialName,
      subtitle: coffee.variety,
      presentation: coffee.presentation,
      beanFormat,
      grindTechniqueId: beanFormat === 'molido' ? grindTechniqueId : undefined,
      quantity,
      notes,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  if (variant === 'compact') {
    return (
      <div className="space-y-3 pt-4 border-t border-[#DDD8CE]">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-meta text-[11px] uppercase text-[#56554E]">
            Presentación de grano
          </span>
          <span className="font-data text-[11px] text-[#20201D]">{coffee.presentation}</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#EFECE3]" role="group" aria-label={`Formato para ${coffee.commercialName}`}>
          <button
            type="button"
            onClick={() => setBeanFormat('en-grano')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
              beanFormat === 'en-grano'
                ? 'bg-white text-[#20201D] shadow-sm'
                : 'text-[#56554E] hover:text-[#20201D]'
            }`}
          >
            <Image
              src="/assets/gratitud/iconos/preparacion/coffee-beans.webp"
              alt=""
              width={20}
              height={20}
              unoptimized
              aria-hidden="true"
              className={`h-5 w-5 shrink-0 transition-opacity ${beanFormat === 'en-grano' ? '' : 'opacity-65 grayscale'}`}
            />
            En grano
          </button>
          <button
            type="button"
            onClick={() => setBeanFormat('molido')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
              beanFormat === 'molido'
                ? 'bg-white text-[#20201D] shadow-sm'
                : 'text-[#56554E] hover:text-[#20201D]'
            }`}
          >
            <Image
              src="/assets/gratitud/iconos/preparacion/coffee-ground.webp"
              alt=""
              width={20}
              height={20}
              unoptimized
              aria-hidden="true"
              className={`h-5 w-5 shrink-0 transition-opacity ${beanFormat === 'molido' ? '' : 'opacity-65 grayscale'}`}
            />
            Molido
          </button>
        </div>

        {beanFormat === 'molido' && (
          <div>
            <label
              htmlFor={`compact-grind-${coffee.id}`}
              className="sr-only"
            >
              Técnica de molienda para {coffee.commercialName}
            </label>
            <select
              id={`compact-grind-${coffee.id}`}
              value={grindTechniqueId}
              onChange={(e) => setGrindTechniqueId(e.target.value as GrindTechniqueId)}
              className="w-full rounded-[10px] border border-[#DDD8CE] bg-[#F8F7F2] px-3 py-2 text-xs text-[#20201D] focus:outline-none focus:border-[#FF6100]"
            >
              {GRIND_TECHNIQUES.map((tech) => (
                <option key={tech.id} value={tech.id}>
                  {tech.shortLabel} · {tech.coarseness}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleAddToBag}
            className="oryzo-ghost-btn inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs whitespace-nowrap"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0D3A52]" strokeWidth={2} aria-hidden="true" />
                Agregado
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                Agregar
              </>
            )}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="oryzo-pill-cta flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[20px] border border-[#DDD8CE] bg-white p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DDD8CE]">
        <div>
          <p className="editorial-meta text-[11px] uppercase text-[#FF6100]">
            Personaliza tu bolsa
          </p>
          <p className="editorial-body text-sm text-[#56554E] mt-0.5">
            {formatCoffeeFormatSummary(beanFormat, beanFormat === 'molido' ? grindTechniqueId : undefined)}
          </p>
        </div>
        <span className="font-data text-sm font-semibold text-[#20201D]">
          {coffee.presentation}
        </span>
      </div>

      {/* Paso 1: En grano o molido */}
      <div className="space-y-2.5">
        <span className="editorial-meta text-xs uppercase text-[#20201D] block">
          1. ¿Cómo prefieres tu café?
        </span>
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Elegir grano o molido">
          <button
            type="button"
            role="radio"
            aria-checked={beanFormat === 'en-grano'}
            onClick={() => setBeanFormat('en-grano')}
            className={`p-4 rounded-[14px] border text-left transition-all ${
              beanFormat === 'en-grano'
                ? 'border-[#FF6100] bg-[#FFF1E8] text-[#20201D]'
                : 'border-[#DDD8CE] bg-[#F8F7F2] text-[#56554E] hover:border-[#20201D]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="editorial-subheading text-sm text-[#20201D]">En grano entero</span>
              <Image
                src="/assets/gratitud/iconos/preparacion/coffee-beans.webp"
                alt=""
                width={24}
                height={24}
                unoptimized
                aria-hidden="true"
                className={`h-7 w-7 shrink-0 transition-opacity ${beanFormat === 'en-grano' ? '' : 'opacity-65 grayscale'}`}
              />
            </div>
            <p className="text-xs text-[#56554E] mt-1">
              Ideal si cuentas con molino en casa para conservar cada nota volátil.
            </p>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={beanFormat === 'molido'}
            onClick={() => setBeanFormat('molido')}
            className={`p-4 rounded-[14px] border text-left transition-all ${
              beanFormat === 'molido'
                ? 'border-[#FF6100] bg-[#FFF1E8] text-[#20201D]'
                : 'border-[#DDD8CE] bg-[#F8F7F2] text-[#56554E] hover:border-[#20201D]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="editorial-subheading text-sm text-[#20201D]">Molido a la medida</span>
              <Image
                src="/assets/gratitud/iconos/preparacion/coffee-ground.webp"
                alt=""
                width={24}
                height={24}
                unoptimized
                aria-hidden="true"
                className={`h-7 w-7 shrink-0 transition-opacity ${beanFormat === 'molido' ? '' : 'opacity-65 grayscale'}`}
              />
            </div>
            <p className="text-xs text-[#56554E] mt-1">
              Calibramos la molienda según tu cafetera o método favorito.
            </p>
          </button>
        </div>
      </div>

      {/* Paso 2: Técnica de molienda condicional */}
      {beanFormat === 'molido' && (
        <div className="space-y-3 pt-2">
          <label
            htmlFor={`pdp-grind-${coffee.id}`}
            className="editorial-meta text-xs uppercase text-[#20201D] block"
          >
            2. Selecciona tu técnica de extracción
          </label>
          <div className="grid sm:grid-cols-2 gap-2">
            {GRIND_TECHNIQUES.map((tech) => {
              const active = tech.id === grindTechniqueId;
              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => setGrindTechniqueId(tech.id)}
                  className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-[12px] border text-left transition-colors ${
                    active
                      ? 'border-[#0D3A52] bg-[#0D3A52] text-white'
                      : 'border-[#DDD8CE] bg-white text-[#20201D] hover:border-[#FF6100]'
                  }`}
                >
                  <Image
                    src={brewIconPath(tech.id)}
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    aria-hidden="true"
                    className={`mt-0.5 h-6 w-6 shrink-0 ${active ? 'brightness-0 invert' : ''}`}
                  />
                  <span>
                    <span className="block text-xs font-semibold leading-tight">{tech.shortLabel}</span>
                    <span className={`mt-0.5 block text-[11px] ${active ? 'text-[#C6D9E2]' : 'text-[#56554E]'}`}>
                      {tech.coarseness}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p id={`pdp-grind-${coffee.id}`} className="text-xs text-[#56554E] bg-[#F8F7F2] rounded-[12px] p-3 border border-[#DDD8CE]">
            <span className="font-semibold text-[#20201D]">{selectedTechnique.label}:</span>{' '}
            {selectedTechnique.extractionNote}
          </p>
        </div>
      )}

      {/* Paso 3: Cantidad y nota opcional */}
      <div className="grid sm:grid-cols-12 gap-4 items-end pt-2">
        <div className="sm:col-span-4 space-y-2">
          <span className="editorial-meta text-xs uppercase text-[#20201D] block">
            Cantidad
          </span>
          <div className="inline-flex items-center rounded-full border border-[#DDD8CE] bg-[#F8F7F2] p-1">
            <button
              type="button"
              aria-label="Disminuir cantidad"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-white transition-colors"
            >
              <Minus className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <span className="font-data text-sm font-semibold w-10 text-center">{quantity}</span>
            <button
              type="button"
              aria-label="Aumentar cantidad"
              onClick={() => setQuantity((q) => Math.min(50, q + 1))}
              className="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-white transition-colors"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="sm:col-span-8 space-y-2">
          <label
            htmlFor={`pdp-note-${coffee.id}`}
            className="editorial-meta text-xs uppercase text-[#56554E] block"
          >
            Nota para Felipe (opcional)
          </label>
          <input
            id={`pdp-note-${coffee.id}`}
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ej. barrio de envío, fecha de regalo o duda sobre extracción..."
            className="w-full rounded-[12px] border border-[#DDD8CE] bg-[#F8F7F2] px-3.5 py-2.5 text-sm text-[#20201D] placeholder:text-[#56554E]/60 focus:outline-none focus:border-[#FF6100]"
          />
        </div>
      </div>

      {/* Acciones principales */}
      <div className="pt-4 border-t border-[#DDD8CE] space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="oryzo-pill-cta flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Solicitar a Felipe por WhatsApp
          </a>
          <button
            type="button"
            onClick={handleAddToBag}
            className="oryzo-ghost-btn inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm whitespace-nowrap"
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 text-[#0D3A52]" strokeWidth={2} aria-hidden="true" />
                En tu pedido
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                Agregar al pedido
              </>
            )}
          </button>
        </div>

        {justAdded && (
          <div className="flex items-center justify-between gap-3 text-xs text-[#0D3A52] bg-[#F8F7F2] rounded-[12px] px-4 py-2.5 border border-[#0D3A52]/25">
            <span>Agregado con tu configuración de molienda.</span>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="font-semibold underline underline-offset-4 hover:text-[#FF6100]"
            >
              Ver pedido completo
            </button>
          </div>
        )}

        <p className="text-xs text-[#56554E] leading-relaxed">
          Tu selección queda en el pedido. Confirmamos valor, disponibilidad y pago por
          transferencia Nequi o Bre-B en WhatsApp, con el comprobante.
        </p>
      </div>
    </div>
  );
}
