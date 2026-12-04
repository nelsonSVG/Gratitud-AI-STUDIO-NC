'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, Copy, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCatalogStore } from '@/lib/catalog-store';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { COFFEE_PAYMENT, hasCoffeePaymentDetails } from '@/lib/payment-info';
import {
  buildBagOrderWhatsAppUrl,
  formatCoffeeFormatSummary,
} from '@/lib/commerce';

export function OrderBagDrawer() {
  const {
    orderBag,
    totalBagCount,
    isBagOpen,
    setIsBagOpen,
    updateBagItemQuantity,
    removeFromOrderBag,
    clearOrderBag,
  } = useCatalogStore();
  const [customerNote, setCustomerNote] = useState('');
  const [copiedKey, setCopiedKey] = useState(false);

  const copyBreBKey = async () => {
    if (!COFFEE_PAYMENT.breBKey) return;
    try {
      await navigator.clipboard.writeText(COFFEE_PAYMENT.breBKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    } catch {
      // Sin permiso de portapapeles, la llave sigue visible para copiar a mano.
    }
  };

  if (!isBagOpen) return null;

  const whatsappUrl = buildBagOrderWhatsAppUrl(orderBag, customerNote);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#20201D]/45 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido de Gratitud Coffee"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#DDD8CE] shadow-2xl">
        <div className="px-6 py-5 border-b border-[#DDD8CE] flex items-center justify-between gap-4 bg-[#F8F7F2]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FF6100]" strokeWidth={1.6} aria-hidden="true" />
            <div>
              <h2 className="editorial-subheading text-base text-[#20201D]">
                Tu pedido de ritual
              </h2>
              <p className="text-xs text-[#56554E]">
                {totalBagCount === 0
                  ? 'Aún no has agregado productos'
                  : `${totalBagCount} ${totalBagCount === 1 ? 'artículo en tu pedido' : 'artículos en tu pedido'}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsBagOpen(false)}
            aria-label="Cerrar pedido"
            className="w-9 h-9 rounded-full border border-[#DDD8CE] inline-flex items-center justify-center text-[#56554E] hover:text-[#20201D] hover:bg-white transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {orderBag.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="editorial-subheading text-lg text-[#20201D]">
                Tu selección está vacía
              </p>
              <p className="editorial-body text-sm text-[#56554E] max-w-xs mx-auto">
                Elige un café en grano o molido según tu técnica de extracción, o suma el Meditation
                Kit para enviarlo junto a Felipe por WhatsApp.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#DDD8CE]">
                {orderBag.map((item) => (
                  <li key={item.lineId} className="py-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="editorial-subheading text-sm text-[#20201D]">{item.title}</p>
                        <p className="text-xs text-[#56554E]">
                          {item.subtitle} · {item.presentation}
                        </p>
                        {item.productType === 'coffee' && item.beanFormat && (
                          <p className="text-xs font-semibold text-[#FF6100] mt-1">
                            {formatCoffeeFormatSummary(item.beanFormat, item.grindTechniqueId)}
                          </p>
                        )}
                        {item.notes?.trim() && (
                          <p className="text-xs text-[#56554E] mt-1">Nota: {item.notes}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromOrderBag(item.lineId)}
                        aria-label={`Quitar ${item.title}`}
                        className="text-[#8A857C] hover:text-[#FF6100] p-1.5"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-[#DDD8CE] bg-[#F8F7F2] p-0.5">
                        <button
                          type="button"
                          aria-label={`Disminuir cantidad de ${item.title}`}
                          onClick={() => updateBagItemQuantity(item.lineId, item.quantity - 1)}
                          className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-white"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.6} aria-hidden="true" />
                        </button>
                        <span className="font-data text-xs font-semibold w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Aumentar cantidad de ${item.title}`}
                          onClick={() => updateBagItemQuantity(item.lineId, item.quantity + 1)}
                          className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-white"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-xs text-[#56554E]">Valor por confirmar</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2 space-y-2">
                <label
                  htmlFor="bag-customer-note"
                  className="editorial-meta text-[11px] uppercase text-[#56554E] block"
                >
                  Ciudad, barrio o indicaciones (opcional)
                </label>
                <textarea
                  id="bag-customer-note"
                  rows={2}
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="Ej. Envío en Bogotá / Recoger en Modelia / Regalo..."
                  className="w-full rounded-[12px] border border-[#DDD8CE] bg-[#F8F7F2] px-3 py-2 text-xs text-[#20201D] focus:outline-none focus:border-[#FF6100]"
                />
              </div>

              <div className="rounded-[12px] border border-[#DDD8CE] bg-[#FFF1E8] p-4 space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FF6100]">
                  Pago por transferencia
                </p>
                {COFFEE_PAYMENT.breBKey ? (
                  <div className="flex items-center justify-between gap-3 rounded-[10px] bg-white border border-[#DDD8CE] px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#56554E]">
                        Llave Bre-B
                      </p>
                      <p className="font-data text-sm font-semibold text-[#20201D] select-all">
                        {COFFEE_PAYMENT.breBKey}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={copyBreBKey}
                      aria-label="Copiar llave Bre-B"
                      className="shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full bg-[#FF6100] text-white text-[11px] font-semibold hover:brightness-90 transition-all"
                    >
                      {copiedKey ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                          Copiada
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-[#20201D]">
                    Te compartimos la llave de pago por WhatsApp al confirmar el pedido.
                  </p>
                )}
                {COFFEE_PAYMENT.breBQrSrc ? (
                  <div className="relative h-40 w-40 mx-auto rounded-[10px] overflow-hidden border border-[#DDD8CE] bg-white">
                    <Image
                      src={COFFEE_PAYMENT.breBQrSrc}
                      alt="Código QR de Bre-B de Gratitud Coffee"
                      fill
                      sizes="160px"
                      className="object-contain p-2"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : null}
                <p className="text-[11px] leading-relaxed text-[#56554E]">
                  {COFFEE_PAYMENT.transferNote}
                  {hasCoffeePaymentDetails() ? '' : ' Confirmamos valor y disponibilidad en el chat.'}
                </p>
              </div>
            </>
          )}
        </div>

        <div className="p-6 border-t border-[#DDD8CE] bg-[#F8F7F2] space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="oryzo-pill-cta w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4" />
            {orderBag.length > 0
              ? 'Enviar pedido a Felipe por WhatsApp'
              : 'Consultar catálogo por WhatsApp'}
          </a>
          {orderBag.length > 0 && (
            <button
              type="button"
              onClick={clearOrderBag}
              className="w-full text-center text-xs text-[#56554E] hover:text-[#20201D] py-1"
            >
              Vaciar selección
            </button>
          )}
          <p className="text-[11px] text-[#56554E] leading-relaxed text-center">
            Pago por transferencia Nequi o Bre-B. Envía el comprobante por WhatsApp y confirmamos
            tu pedido.
          </p>
        </div>
      </div>
    </div>
  );
}
