'use client';

import { useState } from 'react';
import { buildWhatsAppUrl } from '@/lib/links';
import { coffeePaymentMessageLines } from '@/lib/payment-info';
import { GRIND_TECHNIQUES } from '@/lib/commerce';
import type { ProductVariant } from '@/lib/products';

export function ProductPurchase({ name, variants, coffee = false }: { name: string; variants: ProductVariant[]; coffee?: boolean }) {
  const [variantId, setVariantId] = useState(variants[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [format, setFormat] = useState('En grano');
  const selected = variants.find(variant => variant.id === variantId);
  const available = selected && selected.stock_units !== 0;
  const price = selected?.price_cents;
  const message = [
    `Hola Felipe, quisiera solicitar: ${name}.`,
    `Presentación: ${selected?.name ?? 'Por confirmar'}. Cantidad: ${quantity}.`,
    ...(coffee ? [`Preparación: ${format}.`] : []),
    price == null ? 'Quisiera confirmar el precio y la disponibilidad.' :
      `Total de productos: ${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(price * quantity / 100)}. Envío por confirmar.`,
    ...coffeePaymentMessageLines(),
  ].join('\n');
  return <div className="space-y-4">
    <label className="block text-sm font-semibold">Presentación
      <select value={variantId} onChange={event => { setVariantId(event.target.value); setQuantity(1); }} className="mt-2 min-h-11 w-full rounded-lg border border-[var(--color-rule)] px-3">
        {variants.map(variant => <option key={variant.id} value={variant.id}>{variant.name}{variant.stock_units === 0 ? ' (Agotado)' : ''}</option>)}
      </select>
    </label>
    {coffee && <label className="block text-sm font-semibold">Preparación
      <select value={format} onChange={event => setFormat(event.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-[var(--color-rule)] px-3">
        <option value="En grano">En grano</option>
        {GRIND_TECHNIQUES.map(method => <option key={method.id} value={`Molido para ${method.label}`}>Molido para {method.label}</option>)}
      </select>
    </label>}
    <label className="block text-sm font-semibold">Cantidad
      <input type="number" min={1} max={selected?.stock_units == null ? 50 : Math.min(50, Math.max(1, selected.stock_units))} value={quantity} onChange={event => setQuantity(Math.max(1, Math.min(50, selected?.stock_units ?? 50, Number(event.target.value) || 1)))} className="ml-4 min-h-11 w-20 rounded-lg border border-[var(--color-rule)] px-3" />
    </label>
    <p className="text-lg font-semibold">{price == null ? 'Precio por consulta' : new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(price * quantity / 100)}</p>
    {available ? <a href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="oryzo-pill-cta inline-flex min-h-11 items-center px-6 py-3 text-sm">Solicitar por WhatsApp</a> : <p className="text-sm">Esta presentación no está disponible.</p>}
    <p className="text-xs text-[var(--color-ink-muted)]">Felipe confirma disponibilidad, envío y pago por transferencia. Este mensaje no reserva existencias.</p>
  </div>;
}
