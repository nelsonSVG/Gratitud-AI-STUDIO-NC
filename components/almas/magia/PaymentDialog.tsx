'use client';

import {useEffect, useRef, useState} from 'react';
import {Check, Copy, MessageCircle, X} from 'lucide-react';
import {formatCOP} from '@/lib/almas/magia-data';
import {whatsappLink, WHATSAPP_MESSAGES} from '@/lib/almas/whatsapp';
import type {Pricing} from '@/lib/almas/settings';
import {computeCheckout} from '@/lib/almas/checkout-pricing';
import {trackEvent} from '@/lib/almas/meta-pixel';
import {trackOwnEvent} from '@/lib/almas/own-analytics';
import {copyTextToClipboard} from '@/lib/clipboard';

export type PaymentMode = 'wompi' | 'breb' | null;

export default function PaymentDialog({
  mode,
  onClose,
  wompiEnabled,
  pricing,
  breBKey,
}: {
  mode: PaymentMode;
  onClose: () => void;
  wompiEnabled: boolean;
  pricing: Pricing;
  breBKey: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [plan, setPlan] = useState('session');

  const planBaseCOP = plan === 'session' ? pricing.sessionPrice : plan === 'half' ? pricing.halfPrice : pricing.fullPrice;
  const preview = computeCheckout(planBaseCOP, pricing.serviceFeeCOP);

  useEffect(() => {
    if (!mode) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/pagos/iniciar', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name: data.get('name'), email: data.get('email'), plan: data.get('plan')}),
      });
      const result = await response.json();
      if (!response.ok || typeof result.url !== 'string') throw new Error(result.error || 'No pudimos iniciar el pago.');
      const target = new URL(result.url);
      if (target.origin !== 'https://checkout.wompi.co') throw new Error('No pudimos iniciar el pago.');
      trackOwnEvent('checkout_started');
      trackEvent('InitiateCheckout', {
        content_name: 'Magia I',
        content_ids: [String(result.planId ?? plan)],
        value: typeof result.totalCOP === 'number' ? result.totalCOP : preview.totalCOP,
        currency: 'COP',
      });
      window.location.assign(target.toString());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos iniciar el pago.');
      setPending(false);
    }
  }

  async function copyKey() {
    if (await copyTextToClipboard(breBKey)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } else {
      setCopied(false);
    }
  }

  const input = 'mt-1 block min-h-12 w-full rounded-lg border border-[#CFC6BC] px-3 text-base';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="payment-title" className="font-serif text-3xl font-semibold leading-tight text-[#232322]">
            {mode === 'wompi' ? 'Pago en línea con Wompi' : 'Transferencia por Bre-B'}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E6E0D6] text-[#5A554E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {mode === 'wompi' &&
          (wompiEnabled ? (
            <form onSubmit={submit} className="mt-5 space-y-4">
              <p className="text-[15px] leading-relaxed text-[#575551]">
                Elige cómo quieres pagar. Continuarás en la página segura de Wompi.
              </p>
              <label className="block text-[15px] font-semibold text-[#3B3A37]">
                Nombre completo
                <input name="name" autoComplete="name" required minLength={2} maxLength={120} className={input} />
              </label>
              <label className="block text-[15px] font-semibold text-[#3B3A37]">
                Correo electrónico
                <input name="email" type="email" autoComplete="email" required maxLength={254} className={input} />
              </label>
              <label className="block text-[15px] font-semibold text-[#3B3A37]">
                Opción de pago
                <select name="plan" value={plan} onChange={(event) => setPlan(event.target.value)} className={input}>
                  <option value="session">Una clase · {formatCOP(pricing.sessionPrice)}</option>
                  <option value="half">Dos pagos · {formatCOP(pricing.halfPrice)}</option>
                  <option value="full">Programa completo · {formatCOP(pricing.fullPrice)}</option>
                </select>
              </label>
              <div className="rounded-lg border border-[#E6E0D6] bg-[#FAF8F4] p-3 text-sm text-[#3B3A37]">
                <div className="flex justify-between"><span>Curso (plan elegido)</span><strong>{formatCOP(preview.baseCOP)}</strong></div>
                <div className="mt-1 flex justify-between text-[#575551]"><span>Servicio y procesamiento</span><span>{formatCOP(preview.totalCOP - preview.baseCOP)}</span></div>
                <div className="mt-1 flex justify-between border-t border-[#E6E0D6] pt-1 font-semibold"><span>Total a pagar</span><span>{formatCOP(preview.totalCOP)}</span></div>
                <details className="mt-2 text-[#575551]">
                  <summary className="cursor-pointer font-semibold">Ver detalle de cargos</summary>
                  <div className="mt-2 flex justify-between gap-2"><span>Servicio de plataforma</span><span>{formatCOP(preview.serviceCOP)}</span></div>
                  <div className="mt-1 flex justify-between gap-2"><span>Procesamiento estimado</span><span>{formatCOP(preview.wompiFeeCOP)}</span></div>
                  <div className="mt-1 flex justify-between gap-2"><span>Redondeo del total hacia arriba a $100</span><span>{formatCOP(preview.totalCOP - preview.baseCOP - preview.serviceCOP - preview.wompiFeeCOP)}</span></div>
                  <p className="mt-2">El servicio de plataforma cubre alojamiento, registro, infraestructura y comunicaciones del curso.</p>
                  <p className="mt-1">El procesamiento estima la tarifa general de Wompi con IVA. El total se redondea hacia arriba; la comisión real puede variar.</p>
                </details>
              </div>
              {error && (
                <p role="alert" className="text-sm text-[#9D2900]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={pending}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#C74700] px-5 font-semibold text-white transition-colors hover:bg-[#A83B00] disabled:opacity-60"
              >
                {pending ? 'Preparando pago…' : 'Continuar a Wompi'}
              </button>
            </form>
          ) : (
            <div className="mt-5 space-y-4">
              <p className="text-[15px] leading-relaxed text-[#575551]">
                El pago en línea no está disponible en este momento. Escríbele a Felipe para coordinar tu inscripción.
              </p>
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.payment)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C74700] px-5 font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Hablar con Felipe por WhatsApp
              </a>
            </div>
          ))}

        {mode === 'breb' && (
          <div className="mt-5 space-y-4">
            <p className="text-[15px] leading-relaxed text-[#575551]">
              Transfiere a la llave Bre-B y envía el comprobante por WhatsApp. Felipe verifica el pago antes de
              confirmar tu inscripción.
            </p>
            <div className="rounded-xl border border-[#E6E0D6] bg-[#FAF8F4] p-4">
              <span className="block text-xs text-[#6B6862]">Llave Bre-B</span>
              <span className="mt-1 block break-all font-mono text-xl font-semibold text-[#232322]">{breBKey}</span>
              <button
                type="button"
                onClick={copyKey}
                className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D4CCC0] bg-white px-4 text-sm font-semibold text-[#2D2D2C] hover:border-[#C74700] hover:text-[#C74700]"
              >
                {copied ? <Check className="h-4 w-4 text-[#C74700]" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? 'Llave copiada' : 'Copiar llave'}
              </button>
            </div>
            <p className="text-sm tabular-nums text-[#575551]">
              Una clase {formatCOP(pricing.sessionPrice)} · Dos pagos {formatCOP(pricing.halfPrice)} · Completo{' '}
              {formatCOP(pricing.fullPrice)}
            </p>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.payment)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C74700] px-5 font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enviar comprobante por WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
