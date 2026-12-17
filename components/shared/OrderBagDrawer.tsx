'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import { useCatalogStore } from '@/lib/catalog-store';
import { copyTextToClipboard } from '@/lib/clipboard';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { BrandPictogram } from '@/components/shared/BrandIcon';
import {
  BRAND_WARM_SURFACE,
  BrandBadge,
  BrandBadgePictogram,
  BrandWatermark,
} from '@/components/gratitud/BrandSurface';
import { useModalBehavior } from '@/components/gratitud/useModalBehavior';
import { COFFEE_PAYMENT, hasCoffeePaymentDetails } from '@/lib/payment-info';
import {
  buildBagOrderWhatsAppUrl,
  formatCoffeeFormatSummary,
} from '@/lib/commerce';

/** Panel abierto. Se monta solo con el pedido visible, así el foco y el bloqueo de desplazamiento no actúan cerrado. */
function OrderBagDrawerPanel({
  orderBag,
  totalBagCount,
  updateBagItemQuantity,
  removeFromOrderBag,
  clearOrderBag,
  onClose,
}: {
  orderBag: ReturnType<typeof useCatalogStore>['orderBag'];
  totalBagCount: number;
  updateBagItemQuantity: ReturnType<typeof useCatalogStore>['updateBagItemQuantity'];
  removeFromOrderBag: ReturnType<typeof useCatalogStore>['removeFromOrderBag'];
  clearOrderBag: ReturnType<typeof useCatalogStore>['clearOrderBag'];
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useModalBehavior({ overlayRef, panelRef, onClose });
  const [customerNote, setCustomerNote] = useState('');
  const [copiedKey, setCopiedKey] = useState(false);

  const copyBreBKey = async () => {
    if (!COFFEE_PAYMENT.breBKey) return;
    // copyTextToClipboard nunca lanza: si el navegador niega el permiso, la llave sigue visible para copiar a mano.
    if (await copyTextToClipboard(COFFEE_PAYMENT.breBKey)) {
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    }
  };

  const whatsappUrl = buildBagOrderWhatsAppUrl(orderBag, customerNote);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex justify-end bg-[#20201D]/45 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido de Gratitud Coffee"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="drawer-in flex h-full w-full max-w-md flex-col border-l border-[#E8E1D3] bg-[#FFFDF9] shadow-2xl outline-none"
      >
        <header
          className={`flex shrink-0 items-center justify-between gap-4 overflow-hidden border-b border-[#EDE6D9] px-6 py-5 ${BRAND_WARM_SURFACE}`}
        >
          <BrandWatermark />
          <div className="relative flex items-center gap-3">
            <BrandBadge>
              <BrandBadgePictogram name="coffee-bag" />
            </BrandBadge>
            <div>
              <h2 className="editorial-subheading text-xl text-[#20201D]">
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
            onClick={onClose}
            aria-label="Cerrar pedido"
            className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EADFCF] bg-white/70 text-[#56554E] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]"
          >
            <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </header>

        <div className="brand-dialog-scroll flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {orderBag.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <BrandPictogram name="coffee-bag" size={88} title="" className="mx-auto" />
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

        <div className="shrink-0 space-y-3 border-t border-[#EDE6D9] bg-[#FBF8F1] p-6">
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

  if (!isBagOpen) return null;

  return (
    <OrderBagDrawerPanel
      orderBag={orderBag}
      totalBagCount={totalBagCount}
      updateBagItemQuantity={updateBagItemQuantity}
      removeFromOrderBag={removeFromOrderBag}
      clearOrderBag={clearOrderBag}
      onClose={() => setIsBagOpen(false)}
    />
  );
}
