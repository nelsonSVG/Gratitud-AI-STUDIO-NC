'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Check, MapPin, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import {
  formatCopFromCents,
  quoteKit,
  type CatalogPrice,
  type KitQuote,
} from '@/lib/funnel/kit-offer';
import type { FunnelConfig } from '@/lib/funnel/store';
import { readUpsellVariant, upsellTitle, type UpsellCopyVariant } from '@/lib/funnel/experiments';
import { BrandPictogram } from '@/components/shared/BrandIcon';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import type { BagFinish, LabelConfig } from '@/lib/types';

export type FunnelCoffee = {
  slug: string;
  name: string;
  presentation: string;
  priceCents: number;
  purchasable: boolean;
  finish: BagFinish;
  label: LabelConfig;
  notes: string;
};

const STEPS = ['Tu kit', 'Súmale', 'Confirma'] as const;
const GRIND = [
  { id: 'grano', label: 'En grano', detail: 'Para moler en casa, como prefieras.' },
  { id: 'espresso', label: 'Molido', detail: 'Ya listo para la máquina.' },
] as const;

export function KitFunnelCheckout({
  coffees,
  kitPriceCents,
  includedSlug,
  config,
}: {
  coffees: FunnelCoffee[];
  kitPriceCents: number;
  includedSlug: string;
  config: FunnelConfig;
}) {
  const [step, setStep] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [grind, setGrind] = useState<'grano' | 'espresso'>('grano');
  const [coffeeSlug, setCoffeeSlug] = useState<string>(includedSlug);
  const [modal, setModal] = useState<'swap' | 'extras' | null>(null);
  const [extras, setExtras] = useState<Record<string, number>>({});
  const [upsellSlug, setUpsellSlug] = useState<string | null>(null);
  const [upsellGrind, setUpsellGrind] = useState<'grano' | 'espresso'>('grano');
  const [suggestionStep, setSuggestionStep] = useState<0 | 1 | 2>(0);
  const [suggestionSeed, setSuggestionSeed] = useState(() => Math.floor(Math.random() * 997));
  const [abVariant] = useState<UpsellCopyVariant>(() => readUpsellVariant());
  const submittingRef = useRef(false);
  const [fulfillment, setFulfillment] = useState<'shipping' | 'pickup'>('shipping');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [lockedQuote, setLockedQuote] = useState<KitQuote | null>(null);
  const [quoteError, setQuoteError] = useState('');
  const [alert, setAlert] = useState<{ title: string; items: string[] } | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [orderState, setOrderState] = useState<{
    status: 'idle' | 'saving' | 'saved' | 'error';
    code?: string;
    message?: string;
    whatsappUrl?: string;
  }>({ status: 'idle' });
  const [loading, setLoading] = useState(false);

  const maxQuantity = config.limits.maxQuantity;
  const maxExtras = config.limits.maxExtrasPerCoffee;

  useEffect(() => {
    if (!modal) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setModal(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  useEffect(() => {
    if (!alert) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setAlert(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [alert]);

  const prices = useMemo(() => {
    const map = new Map<string, CatalogPrice>();
    for (const coffee of coffees) {
      map.set(coffee.slug, {
        slug: coffee.slug,
        name: coffee.name,
        presentation: coffee.presentation,
        priceCents: coffee.priceCents,
      });
    }
    return map;
  }, [coffees]);

  const includedCents = prices.get(includedSlug)?.priceCents ?? 4_500_000;
  const purchasable = useMemo(() => coffees.filter(coffee => coffee.purchasable), [coffees]);

  const selection = useMemo(() => ({
    quantity,
    coffeeSlug,
    extras: Object.entries(extras).map(([slug, qty]) => ({
      slug,
      name: prices.get(slug)?.name ?? slug,
      quantity: qty,
    })),
    upsellSlug,
  }), [quantity, coffeeSlug, extras, upsellSlug, prices]);

  const quote = useMemo(
    () => quoteKit(selection, {
      kitPriceCents,
      includedCoffeeCents: includedCents,
      includedCoffeeSlug: includedSlug,
      prices,
      maxQuantity,
      maxExtras,
    }),
    [selection, kitPriceCents, includedCents, includedSlug, prices, maxQuantity, maxExtras],
  );

  const premiumPool = useMemo(() => {
    if (!config.upsell.enabled) return [];
    const competition = purchasable.filter(coffee =>
      coffee.slug !== coffeeSlug
      && (coffee.presentation.includes('150') || coffee.priceCents >= 13_000_000));
    const configured = purchasable.find(coffee => coffee.slug === config.upsell.slug);
    if (configured && configured.slug !== coffeeSlug) {
      return [configured, ...competition.filter(coffee => coffee.slug !== configured.slug)];
    }
    return competition.sort((a, b) => a.priceCents - b.priceCents);
  }, [purchasable, config.upsell, coffeeSlug]);

  const alternativePool = useMemo(() => {
    if (!config.downsell.enabled) return [];
    const configured = purchasable.find(coffee => coffee.slug === config.downsell.slug);
    const base = purchasable.filter(coffee =>
      coffee.slug !== includedSlug
      && coffee.slug !== coffeeSlug
      && !premiumPool.some(premium => premium.slug === coffee.slug));
    if (configured && configured.slug !== coffeeSlug && !premiumPool.some(premium => premium.slug === configured.slug)) {
      return [configured, ...base.filter(coffee => coffee.slug !== configured.slug)];
    }
    return base;
  }, [purchasable, config.downsell, includedSlug, coffeeSlug, premiumPool]);

  const suggested = useMemo(() => {
    if (upsellSlug || suggestionStep >= 2) return undefined;
    const pool = suggestionStep === 0
      ? (premiumPool.length ? premiumPool : alternativePool)
      : alternativePool;
    if (!pool.length) return undefined;
    return pool[suggestionSeed % pool.length];
  }, [upsellSlug, suggestionStep, suggestionSeed, premiumPool, alternativePool]);


  function declineSuggestion() {
    setUpsellGrind('grano');
    setSuggestionSeed(Math.floor(Math.random() * 997));
    setSuggestionStep(current => (current === 0 ? 1 : 2));
  }

  const extraCount = Object.values(extras).reduce((sum, qty) => sum + qty, 0);
  const adjustExtra = (slug: string, delta: number) => {
    setExtras(current => {
      const next = Math.max(0, Math.min(maxExtras, (current[slug] ?? 0) + delta));
      const copy = { ...current };
      if (next === 0) delete copy[slug];
      else copy[slug] = next;
      return copy;
    });
  };

  async function confirmQuote() {
    setLoading(true);
    setQuoteError('');
    setLockedQuote(null);
    try {
      const response = await fetch('/api/funnel/kit-navidad/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selection),
      });
      const data = await response.json() as { quote?: KitQuote; error?: string };
      if (!data.quote) throw new Error(data.error ?? 'No se pudo cotizar.');
      setLockedQuote(data.quote);
    } catch {
      setQuoteError('No pudimos confirmar el total. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  function goToReview() {
    if (!validateKitStep()) return;
    setStep(2);
    void confirmQuote();
  }

  const pickup = fulfillment === 'pickup';
  const deliveryReady = pickup || (city.trim().length > 1 && address.trim().length > 5);
  const grindLabel = GRIND.find(option => option.id === grind)?.label ?? 'En grano';
  const finalQuote = lockedQuote && lockedQuote.totalCents === quote.totalCents ? lockedQuote : quote;
  const selectedCoffee = coffeeSlug === includedSlug ? null : prices.get(coffeeSlug);
  const selectedCoffeeData = coffees.find(coffee => coffee.slug === coffeeSlug)
    ?? coffees.find(coffee => coffee.slug === includedSlug);
  function validateKitStep(): boolean {
    const missing: string[] = [];
    if (!pickup) {
      if (city.trim().length < 2) missing.push('Ciudad de entrega');
      if (address.trim().length < 6) missing.push('Dirección de entrega');
    }
    if (missing.length > 0) {
      setAlert({
        title: pickup ? 'Revisa la entrega' : 'Te falta completar la entrega',
        items: missing,
      });
      return false;
    }
    return true;
  }

  function advanceFromKit() {
    if (!validateKitStep()) return;
    setStep(1);
  }

  function goToStep(index: number) {
    if (index === step) return;
    if (index >= 1 && !validateKitStep()) return;
    if (index < 2) resetOrder();
    if (index === 2) {
      goToReview();
      return;
    }
    setStep(index);
  }

  const baseLine = finalQuote.lines.find(line => line.kind === 'base');
  const swapLine = finalQuote.lines.find(line => line.kind === 'swap');
  const otherLines = finalQuote.lines.filter(line => line.kind !== 'base' && line.kind !== 'swap');
  const kitBaseCents = baseLine?.totalCents ?? kitPriceCents;
  const swapDeltaCents = swapLine?.totalCents ?? 0;
  const kitFinalCents = kitBaseCents + swapDeltaCents;
  const kitLabel = selectedCoffee ? `Kit Navidad con café ${selectedCoffee.name}` : 'Kit Navidad';

  function isValidEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  function resetOrder() {
    submittingRef.current = false;
    setOrderState(current => (current.status === 'saving' ? current : { status: 'idle' }));
  }

  async function submitOrder() {
    if (submittingRef.current || orderState.status === 'saving' || orderState.status === 'saved') return;

    const missing: string[] = [];
    if (customerName.trim().length < 2) missing.push('Tu nombre');
    if (customerPhone.replace(/\D/g, '').length < 7) missing.push('Tu teléfono');
    if (customerEmail.trim() && !isValidEmail(customerEmail)) missing.push('Un correo válido');
    if (!pickup) {
      if (city.trim().length < 2) missing.push('Ciudad de entrega');
      if (address.trim().length < 6) missing.push('Dirección de entrega');
    }
    if (missing.length > 0) {
      setAlert({ title: 'Falta completar tus datos', items: missing });
      return;
    }

    submittingRef.current = true;
    const pendingTab = window.open('', '_blank');
    setOrderState({ status: 'saving' });

    try {
      const response = await fetch('/api/funnel/kit-navidad/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...selection,
          fulfillment,
          city,
          address,
          note,
          grind,
          upsellGrind: upsellSlug ? upsellGrind : null,
          name: customerName,
          phone: customerPhone,
          email: customerEmail,
          paymentMethod: 'whatsapp',
          abVariant,
        }),
      });
      const data = await response.json() as {
        order?: { code: string };
        whatsappUrl?: string;
        paymentUrl?: string;
        error?: string;
      };

      if (!response.ok) {
        submittingRef.current = false;
        pendingTab?.close();
        setOrderState({
          status: 'error',
          code: data.order?.code,
          message: data.error ?? 'No pudimos guardar el pedido. Intenta de nuevo.',
          whatsappUrl: data.whatsappUrl,
        });
        return;
      }

      setOrderState({ status: 'saved', code: data.order?.code, whatsappUrl: data.whatsappUrl });
      if (pendingTab && data.whatsappUrl) {
        pendingTab.location.href = data.whatsappUrl;
      } else if (data.whatsappUrl) {
        window.location.href = data.whatsappUrl;
      }
    } catch {
      submittingRef.current = false;
      pendingTab?.close();
      setOrderState({ status: 'error', message: 'No pudimos guardar el pedido. Revisa tu conexión.' });
    }
  }

  function formatLineTotal(totalCents: number, kind: string): string {
    if (kind === 'swap') {
      const sign = totalCents >= 0 ? '+' : '−';
      return `${sign}${formatCopFromCents(Math.abs(totalCents))}`;
    }
    return formatCopFromCents(totalCents);
  }

  function lineThumbnail(lineId: string) {
    if (lineId === 'kit') {
      return (
        <Image
          src="/assets/gratitud/productos/kit-navidad/combo-completo.webp"
          alt=""
          width={96}
          height={76}
          sizes="32px"
          aria-hidden="true"
          className="h-full w-full object-contain"
        />
      );
    }
    const slug = lineId.startsWith('extra-')
      ? lineId.slice(6)
      : lineId.startsWith('upsell-')
        ? lineId.slice(7)
        : lineId === 'swap'
          ? coffeeSlug
          : null;
    const coffee = slug ? coffees.find(item => item.slug === slug) : undefined;
    if (!coffee) return null;
    return <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="sm" className="w-full" />;
  }

  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 pb-36 pt-5 sm:px-8 lg:pb-16 lg:pt-8">
      <div className="relative mx-auto flex w-full max-w-[320px] items-center justify-between sm:max-w-[420px]">
        <span aria-hidden="true" className="absolute left-[18px] right-[18px] top-1/2 h-0.5 -translate-y-1/2 bg-[#E4E2DC]" />
        <span
          aria-hidden="true"
          className="absolute left-[18px] top-1/2 h-0.5 -translate-y-1/2 bg-[#FF6100] transition-all duration-300"
          style={{ width: `calc(${step} * (100% - 36px) / 2)` }}
        />
        {STEPS.map((label, index) => {
          const done = index < step;
          const current = index === step;
          const reachable = index === 0 || deliveryReady;
          const clickable = done || (reachable && !current);
          const marker = `relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${
            done
              ? 'border-[#FF6100] bg-[#FF6100] text-white'
              : current
                ? 'border-[#20201D] bg-[#20201D] text-white'
                : reachable
                  ? 'border-[#FF6100] bg-[#F8F7F2] text-[#FF6100]'
                  : 'border-[#E4E2DC] bg-[#F8F7F2] text-[#8A857C]'
          }`;
          return clickable ? (
            <button
              key={label}
              type="button"
              onClick={() => goToStep(index)}
              aria-label={done ? `Volver al paso ${index + 1}: ${label}` : `Ir al paso ${index + 1}: ${label}`}
              className={`${marker} transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]`}
            >
              {done ? <Check className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" /> : index + 1}
            </button>
          ) : (
            <span
              key={label}
              aria-current={current ? 'step' : undefined}
              aria-disabled={!current ? true : undefined}
              className={marker}
            >
              {index + 1}
            </span>
          );
        })}
      </div>
      <p className="mt-3 text-center text-sm font-medium text-[#5E5B54]">
        Paso {step + 1} de 3 · {STEPS[step]}
      </p>

      <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {step === 0 && (
            <>
              <section className="rounded-[22px] border border-[#E4E2DC] bg-white">
                <div className="flex gap-4 p-4 sm:gap-6 sm:p-5">
                  <div className="flex w-[38%] max-w-[220px] shrink-0 items-center justify-center rounded-[14px] bg-[#F3F1EA] p-3">
                    <Image
                      src="/assets/gratitud/productos/kit-navidad/combo-completo.webp"
                      alt="Kit Navidad: máquina de espresso portátil y bolsa de Ancestros de 250 g"
                      width={680}
                      height={540}
                      sizes="(max-width: 640px) 40vw, 220px"
                      priority
                      className="h-auto w-full"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col justify-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#FF6100]">Kit Navidad · Edición 2026</p>
                    <h1 className="text-lg font-bold leading-tight sm:text-xl">Máquina de espresso y café de 250 g</h1>
                    <p className="text-base leading-relaxed text-[#56554E]">Incluye café de 250 g. La taza no está incluida.</p>
                    <div className="mt-1">
                      <p className="text-sm font-semibold text-[#56554E]">¿Cuántos kits quieres?</p>
                      <div className="mt-2 inline-flex items-center gap-3 rounded-full border border-[#E4E2DC] px-2 py-1">
                        <button type="button" onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Quitar un kit" className="inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-[#F8F7F2]">
                          <Minus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                        </button>
                        <span className="min-w-5 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                        <button type="button" onClick={() => setQuantity(q => Math.min(maxQuantity, q + 1))} aria-label="Añadir un kit" className="inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-[#F8F7F2]">
                          <Plus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>


              <div className="grid gap-4 sm:grid-cols-2">
                <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5">
                  <h2 className="text-lg font-semibold sm:text-xl">¿Cómo quieres el café?</h2>
                  <p className="mt-1 text-sm text-[#5A5A56]">Así lo preparamos antes de despachar.</p>
                  <div className="mt-3 space-y-2">
                    {GRIND.map(option => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={grind === option.id}
                        onClick={() => setGrind(option.id)}
                        className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                          grind === option.id ? 'border-[#FF6100] bg-[#FFF6F0]' : 'border-[#E4E2DC] hover:bg-[#FAF9F5]'
                        }`}
                      >
                        <Image
                          src={option.id === 'grano'
                            ? '/assets/gratitud/iconos/preparacion/coffee-beans.webp'
                            : '/assets/gratitud/iconos/preparacion/coffee-ground.webp'}
                          alt=""
                          width={26}
                          height={26}
                          unoptimized
                          aria-hidden="true"
                          className={`h-6 w-6 shrink-0 ${grind === option.id ? '' : 'opacity-65 grayscale'}`}
                        />
                        <span>
                          <span className="block text-base font-semibold">{option.label}</span>
                          <span className="block text-sm text-[#5A5A56]">{option.detail}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5">
                  <h2 className="text-lg font-semibold sm:text-xl">¿Cómo lo recibes?</h2>
                  <p className="mt-1 text-sm text-[#5A5A56]">Elige una opción.</p>
                  <div className="mt-3 space-y-2">
                    {([['shipping', 'Envío a domicilio', 'Pagas el envío al recibir.', 'delivery'], ['pickup', 'Recoger en Gratitud', 'Cra. 82 #23D-23, Modelia, Bogotá. Sin costo.', 'pickup']] as const).map(([id, label, detail, pictogram]) => (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={fulfillment === id}
                        onClick={() => setFulfillment(id)}
                        className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                          fulfillment === id ? 'border-[#FF6100] bg-[#FFF6F0]' : 'border-[#E4E2DC] hover:bg-[#FAF9F5]'
                        }`}
                      >
                        <BrandPictogram name={pictogram} size={36} title="" />
                        <span>
                          <span className="block text-base font-semibold">{label}</span>
                          <span className="block text-sm text-[#5A5A56]">{detail}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {fulfillment === 'shipping' && (
                <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="text-sm font-semibold">
                      Ciudad
                      <input value={city} onChange={event => setCity(event.target.value)} autoComplete="address-level2" className="mt-1 min-h-11 w-full rounded-xl border border-[#E4E2DC] px-3 text-sm font-normal" />
                    </label>
                    <label className="text-sm font-semibold">
                      Dirección
                      <input value={address} onChange={event => setAddress(event.target.value)} autoComplete="street-address" className="mt-1 min-h-11 w-full rounded-xl border border-[#E4E2DC] px-3 text-sm font-normal" />
                    </label>
                  </div>
                </section>
              )}

              <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5">
                <h2 className="text-lg font-semibold sm:text-xl">El café del kit</h2>
                <p className="mt-1 text-sm text-[#5A5A56]">Incluye Ancestros de 250 g. Si prefieres otro, lo cambias aquí.</p>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#E4E2DC] p-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#F3F1EA] p-1.5">
                      {selectedCoffeeData && (
                        <StudioBagMockup labelConfig={selectedCoffeeData.label} finish={selectedCoffeeData.finish} size="sm" className="w-full" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{selectedCoffee ? `Kit Navidad con café ${selectedCoffee.name}` : 'Ancestros'}</p>
                      <p className="text-sm text-[#5A5A56]">
                        {selectedCoffee
                          ? `${selectedCoffee.presentation} · reemplaza a Ancestros`
                          : '250 g · incluido en el kit'}
                      </p>
                      {selectedCoffee && (
                        <>
                          <p className="mt-1 flex items-baseline gap-2 text-sm">
                            <span className="text-[#8A857C] line-through">{formatCopFromCents(kitPriceCents)}</span>
                            <span className="font-semibold text-[#20201D]">{formatCopFromCents(kitPriceCents + selectedCoffee.priceCents - includedCents)}</span>
                          </p>
                          <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.04em] text-[#FF6100]">
                            +{formatCopFromCents(selectedCoffee.priceCents - includedCents)} de diferencia
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                  <button type="button" onClick={() => setModal('swap')} className="min-h-11 shrink-0 rounded-full border border-[#FF6100] px-4 text-sm font-semibold text-[#FF6100] transition hover:bg-[#FFF6F0]">
                    {selectedCoffee ? 'Cambiar' : 'Pedirlo con otro café'}
                  </button>
                </div>
              </section>
            </>
          )}

          {step === 1 && (
            <>
              <section className="rounded-[22px] border border-[#FF6100] bg-[#FFF6F0] p-5 sm:p-6">
                <h2 className="text-xl font-bold leading-tight sm:text-2xl">¿Sumamos algo a tu pedido?</h2>
                <p className="mt-1 text-sm text-[#5A5A56]">Más café para estrenar la máquina, o para tener de reserva.</p>
                <button
                  type="button"
                  onClick={() => setModal('extras')}
                  className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-6 text-[15px] font-semibold text-white transition hover:brightness-95"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  Agregar café
                </button>
                {extraCount > 0 && (
                  <p className="mt-3 text-sm font-semibold text-[#56554E]">
                    {extraCount === 1 ? 'Una bolsa agregada' : `${extraCount} bolsas agregadas`}
                  </p>
                )}
              </section>

              {suggested && !upsellSlug && (
                <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#FF6100]">
                        {suggestionStep === 0 ? 'Te sugerimos' : 'Otra opción'}
                      </p>
                      <h2 className="mt-1 text-xl font-bold leading-tight sm:text-2xl">
                        {suggestionStep === 0
                          ? upsellTitle(abVariant, suggested.name)
                          : `También te puede gustar ${suggested.name.replace(' · ', ' ')}`}
                      </h2>
                    </div>
                    <p className="shrink-0 text-xl font-extrabold leading-tight tabular-nums text-[#FF6100] sm:text-2xl">
                      +{formatCopFromCents(suggested.priceCents)}
                      <span className="block text-right text-xs font-medium text-[#8A857C]">{suggested.presentation}</span>
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-4 sm:gap-5">
                    <div className="w-24 shrink-0 rounded-[14px] bg-[#F3F1EA] p-2 sm:w-36">
                      <StudioBagMockup labelConfig={suggested.label} finish={suggested.finish} size="md" className="w-full" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-base leading-relaxed text-[#56554E]">
                        Una bolsa extra para tu kit, además del café que ya incluye.
                      </p>
                      {suggested.notes ? (
                        <p className="mt-1.5 text-sm leading-snug text-[#8A857C]">Notas: {suggested.notes}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#5A5A56]">Molienda</span>
                    <div className="inline-flex rounded-full border border-[#E4E2DC] bg-[#F8F7F2] p-1">
                      {([['grano', 'En grano', '/assets/gratitud/iconos/preparacion/coffee-beans.webp'], ['espresso', 'Molido', '/assets/gratitud/iconos/preparacion/coffee-ground.webp']] as const).map(([id, label, icon]) => (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={upsellGrind === id}
                          onClick={() => setUpsellGrind(id)}
                          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors ${
                            upsellGrind === id ? 'bg-white text-[#20201D] shadow-sm' : 'text-[#56554E] hover:text-[#20201D]'
                          }`}
                        >
                          <Image
                            src={icon}
                            alt=""
                            width={16}
                            height={16}
                            unoptimized
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 ${upsellGrind === id ? '' : 'opacity-65 grayscale'}`}
                          />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex gap-2 border-t border-[#E4E2DC] pt-3">
                    <button type="button" onClick={() => setUpsellSlug(suggested.slug)} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[#FF6100] px-5 text-base font-semibold text-white transition hover:brightness-95 sm:flex-none">
                      Sí, agrégala
                    </button>
                    <button type="button" onClick={declineSuggestion} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-[#E4E2DC] px-5 text-base font-semibold text-[#56554E] transition hover:bg-[#FAF9F5] sm:flex-none">
                      No, gracias
                    </button>
                  </div>
                </section>
              )}

              {upsellSlug && (
                <p className="rounded-xl bg-[#EDF3EC] px-4 py-3 text-sm font-semibold text-[#2C5138]">
                  {prices.get(upsellSlug)?.name} agregado al pedido · {upsellGrind === 'grano' ? 'En grano' : 'Molido'}.
                </p>
              )}

            </>
          )}

          {step === 2 && (
            <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5 sm:p-6">
              <h2 className="text-xl font-bold sm:text-2xl">Revisa tu pedido</h2>
              <ul className="mt-4 divide-y divide-[#E4E2DC]">
                {baseLine && (
                  <li className="py-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F3F1EA] p-2">
                        {lineThumbnail(baseLine.id)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-semibold leading-tight">{kitLabel}</p>
                        <p className="mt-1 text-sm leading-snug text-[#56554E]">
                          {swapLine ? swapLine.detail : baseLine.detail}
                        </p>
                        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <p className="text-sm font-semibold text-[#20201D]">Cantidad: {baseLine.quantity}</p>
                          {!swapLine && <p className="text-lg font-semibold tabular-nums">{formatCopFromCents(baseLine.totalCents)}</p>}
                        </div>
                        {swapLine && (
                          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <span className="text-sm text-[#8A857C]">
                              antes <span className="tabular-nums line-through">{formatCopFromCents(kitBaseCents)}</span>
                            </span>
                            <span className="text-xl font-bold tabular-nums">{formatCopFromCents(kitFinalCents)}</span>
                            <span className="w-full text-xs font-semibold text-[#FF6100]">
                              Diferencia {formatLineTotal(swapDeltaCents, 'swap')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                )}
                {otherLines.map(line => (
                  <li key={line.id} className="py-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F3F1EA] p-2">
                        {lineThumbnail(line.id)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-semibold leading-tight">{line.label}</p>
                        <p className="mt-1 text-sm leading-snug text-[#56554E]">{line.detail}</p>
                        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <p className="text-sm font-semibold text-[#20201D]">Cantidad: {line.quantity}</p>
                          <p className="text-lg font-semibold tabular-nums">{formatCopFromCents(line.totalCents)}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#F8F7F2] p-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6100]" strokeWidth={1.7} aria-hidden="true" />
                <div className="min-w-0 text-sm">
                  <p className="font-semibold">{pickup ? 'Recoges en Gratitud' : 'Envío a domicilio'}</p>
                  <p className="mt-0.5 text-[#56554E]">
                    {pickup
                      ? 'Cra. 82 #23D-23, Modelia, Bogotá. Sin costo.'
                      : `${city.trim()} · ${address.trim()}`}
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <h3 className="text-base font-semibold">Tus datos</h3>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm font-semibold">
                    Nombre
                    <input
                      value={customerName}
                      onChange={event => { setCustomerName(event.target.value); resetOrder(); }}
                      autoComplete="name"
                      className="mt-1 min-h-12 w-full rounded-xl border border-[#E4E2DC] px-3 text-base font-normal"
                    />
                  </label>
                  <label className="block text-sm font-semibold">
                    Teléfono
                    <input
                      value={customerPhone}
                      onChange={event => { setCustomerPhone(event.target.value); resetOrder(); }}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      className="mt-1 min-h-12 w-full rounded-xl border border-[#E4E2DC] px-3 text-base font-normal"
                    />
                  </label>
                  <label className="block text-sm font-semibold sm:col-span-2">
                    Correo (opcional)
                    <input
                      value={customerEmail}
                      onChange={event => { setCustomerEmail(event.target.value); resetOrder(); }}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className="mt-1 min-h-12 w-full rounded-xl border border-[#E4E2DC] px-3 text-base font-normal"
                    />
                  </label>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F8F7F2] p-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6100]" strokeWidth={1.7} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-base font-semibold">Confirmas por WhatsApp</p>
                  <p className="text-sm leading-snug text-[#56554E]">
                    Guardamos tu pedido y te escribimos para coordinar la entrega. {pickup ? 'Pagas al recoger.' : 'Pagas al recibir.'}
                  </p>
                </div>
              </div>

              <label className="mt-5 block text-sm font-semibold">
                Nota para el pedido (opcional)
                <textarea value={note} onChange={event => { setNote(event.target.value); resetOrder(); }} rows={2} placeholder="Barrio, fecha de entrega o una indicación" className="mt-1.5 w-full rounded-xl border border-[#E4E2DC] px-3 py-2 text-base font-normal" />
              </label>
              {quoteError && <p role="alert" className="mt-3 text-sm font-semibold text-[#8A4B00]">{quoteError}</p>}
              {orderState.status === 'saved' && (
                <div className="mt-4 rounded-xl bg-[#EDF3EC] p-3 text-sm text-[#2C5138]">
                  <p className="font-semibold">Pedido {orderState.code} guardado.</p>
                  <p className="mt-0.5">Abrimos WhatsApp para confirmar la entrega y el pago.</p>
                </div>
              )}
              {orderState.status === 'error' && (
                <div role="alert" className="mt-4 rounded-xl bg-[#FFF6F0] p-3 text-sm">
                  <p className="font-semibold text-[#8A4B00]">{orderState.message}</p>
                  {orderState.whatsappUrl && (
                    <a
                      href={orderState.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-10 items-center font-semibold text-[#FF6100] underline underline-offset-4"
                    >
                      Confirmar este pedido por WhatsApp
                    </a>
                  )}
                  {orderState.code && <p className="mt-1 text-[#56554E]">Pedido {orderState.code} guardado.</p>}
                </div>
              )}
            </section>
          )}

          <div className="hidden lg:block">
            {step > 0 && (
              <button type="button" onClick={() => { resetOrder(); setStep(step - 1); }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E4E2DC] px-5 text-sm font-semibold text-[#56554E] transition hover:bg-white">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                Atrás
              </button>
            )}
          </div>
          {step === 0 && !deliveryReady && <p className="text-sm text-[#8A857C]">Completa ciudad y dirección para continuar.</p>}
        </div>

        <aside className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-24 rounded-[22px] border border-[#E4E2DC] bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E5B54]">Total de productos</p>
            <p className="mt-1 text-[2.125rem] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-[#FF6100]">
              {formatCopFromCents(finalQuote.totalCents)}
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#56554E]">
              {pickup
                ? 'Recoger en Gratitud: Cra. 82 #23D-23, Modelia, Bogotá. Sin costo.'
                : 'El envío se paga al recibir y depende de tu ciudad.'}
            </p>
            <ul className="mt-4 space-y-2 border-t border-[#E4E2DC] pt-4 text-sm text-[#5A5A56]">
              {baseLine && (
                <li className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#F3F1EA] p-0.5">
                      {lineThumbnail(baseLine.id)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate">{kitLabel} × {baseLine.quantity}</span>
                      {swapLine && <span className="block text-xs text-[#8A857C]">antes <span className="tabular-nums line-through">{formatCopFromCents(kitBaseCents)}</span></span>}
                      {swapLine && <span className="block text-xs font-semibold text-[#FF6100]">Cambio de café · diferencia {formatLineTotal(swapDeltaCents, 'swap')}</span>}
                    </span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-[#20201D]">{formatCopFromCents(kitFinalCents)}</span>
                </li>
              )}
              {otherLines.map(line => (
                <li key={line.id} className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#F3F1EA] p-0.5">
                      {lineThumbnail(line.id)}
                    </span>
                    <span className="truncate">{line.label} × {line.quantity}</span>
                  </span>
                  <span className="shrink-0 tabular-nums">{formatCopFromCents(line.totalCents)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-[#E4E2DC] pt-4">
              {step < 2 ? (
                <button
                  type="button"
                  onClick={() => { if (step === 0) advanceFromKit(); else goToReview(); }}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FF6100] px-6 text-base font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {step === 0 ? 'Continuar' : 'Revisar pedido'}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              ) : orderState.status === 'saved' && orderState.whatsappUrl ? (
                <a
                  href={orderState.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FF6100] px-6 text-base font-semibold text-white transition hover:brightness-95"
                >
                  Abrir WhatsApp
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={submitOrder}
                  disabled={orderState.status === 'saving'}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FF6100] px-6 text-base font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {orderState.status === 'saving' ? 'Guardando pedido…' : 'Confirmar por WhatsApp'}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              )}
              <p className="mt-3 text-center text-sm leading-relaxed text-[#5E5B54]">
                No se cobra en línea. Confirmamos la entrega y el pago por WhatsApp.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E2DC] bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center gap-2">
          {step > 0 && step < 2 && (
            <button
              type="button"
              onClick={() => { resetOrder(); setStep(step - 1); }}
              aria-label="Volver un paso"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E4E2DC] text-[#56554E]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5E5B54]">Total</p>
            <p className="text-lg font-extrabold leading-none tabular-nums text-[#FF6100]">{formatCopFromCents(finalQuote.totalCents)}</p>
          </div>
          {step === 0 ? (
            <button type="button" onClick={advanceFromKit} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-5 text-[15px] font-semibold text-white">
              Continuar
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          ) : step === 1 ? (
            <button type="button" onClick={goToReview} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-5 text-[15px] font-semibold text-white">
              Revisar
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          ) : orderState.status === 'saved' && orderState.whatsappUrl ? (
            <a
              href={orderState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-4 text-[15px] font-semibold text-white"
            >
              WhatsApp
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={submitOrder}
              disabled={orderState.status === 'saving'}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-4 text-[15px] font-semibold text-white disabled:opacity-60"
            >
              {orderState.status === 'saving' ? 'Guardando…' : 'Confirmar por WhatsApp'}
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {alert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#20201D]/50 p-6" role="dialog" aria-modal="true" aria-labelledby="checkout-alert-title">
          <div className="w-full max-w-sm rounded-[22px] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#FF6100]">Falta un dato</p>
            <h2 id="checkout-alert-title" className="mt-1 text-xl font-bold">{alert.title}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-base text-[#56554E]">
              {alert.items.map(item => <li key={item}>{item}</li>)}
            </ul>
            <button
              type="button"
              autoFocus
              onClick={() => setAlert(null)}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#FF6100] px-5 text-base font-semibold text-white transition hover:brightness-95"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#20201D]/50 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="coffee-dialog-title">
          <div className="flex max-h-[85vh] w-full flex-col rounded-t-[22px] bg-white p-5 sm:max-w-lg sm:rounded-[22px]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="coffee-dialog-title" className="text-lg font-semibold sm:text-xl">
                  {modal === 'swap' ? 'Elige el café del kit' : 'Agrega café a tu pedido'}
                </h2>
                <p className="mt-1 text-sm text-[#5A5A56]">
                  {modal === 'swap'
                    ? `Ancestros (${formatCopFromCents(includedCents)}) viene incluido. Si eliges otro, restamos ese valor y pagas solo la diferencia.`
                    : 'Elige cuántas bolsas quieres de cada café.'}
                </p>
              </div>
              <button type="button" onClick={() => setModal(null)} aria-label="Cerrar" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E2DC]">
                <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto overscroll-contain pr-1"><ul className="space-y-2">
              {purchasable.map(coffee => {
                if (modal === 'swap') {
                  const active = coffeeSlug === coffee.slug;
                  const delta = coffee.priceCents - includedCents;
                  return (
                    <li key={coffee.slug}>
                      <button
                        type="button"
                        onClick={() => { setCoffeeSlug(coffee.slug); setModal(null); }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                          active ? 'border-[#FF6100] bg-[#FFF6F0]' : 'border-[#E4E2DC] hover:bg-[#FAF9F5]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[#F3F1EA] p-1">
                            <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="sm" className="w-full" />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold">{coffee.name}</span>
                            <span className="block text-sm text-[#5A5A56]">{coffee.presentation}</span>
                          </span>
                        </span>
                        <span className="shrink-0 text-right">
                          <span className="block text-[11px] tabular-nums text-[#8A857C]">Precio {formatCopFromCents(coffee.priceCents)}</span>
                          <span className={`block text-[13px] font-semibold tabular-nums ${coffee.slug === includedSlug ? 'text-[#56554E]' : 'text-[#FF6100]'}`}>
                            {coffee.slug === includedSlug ? 'Incluido en el kit' : delta > 0 ? `Diferencia +${formatCopFromCents(delta)}` : 'Sin diferencia'}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                }
                const current = extras[coffee.slug] ?? 0;
                return (
                  <li key={coffee.slug} className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${current > 0 ? 'border-[#FF6100] bg-[#FFF6F0]' : 'border-[#E4E2DC]'}`}>
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[#F3F1EA] p-1">
                        <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="sm" className="w-full" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{coffee.name}</p>
                        <p className="text-sm text-[#5A5A56]">{coffee.presentation} · {formatCopFromCents(coffee.priceCents)}</p>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1.5">
                      <button type="button" onClick={() => adjustExtra(coffee.slug, -1)} aria-label={`Quitar una bolsa de ${coffee.name}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E2DC]">
                        <Minus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                      </button>
                      <span className="min-w-5 text-center text-sm font-semibold tabular-nums">{current}</span>
                      <button type="button" onClick={() => adjustExtra(coffee.slug, 1)} aria-label={`Añadir una bolsa de ${coffee.name}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E2DC]">
                        <Plus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul></div>

            {modal === 'swap' && (
              <p className="mt-3 border-t border-[#E4E2DC] pt-3 text-base leading-relaxed text-[#56554E]">
                Esto no agrega una bolsa: cambia el café que ya viene en el kit. Si eliges uno más costoso, solo pagas la diferencia.
              </p>
            )}

            {modal === 'extras' && (
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#E4E2DC] pt-3">
                <p className="text-sm text-[#5A5A56]">{extraCount === 0 ? 'Sin bolsas nuevas' : `${extraCount} bolsa${extraCount === 1 ? '' : 's'}`}</p>
                <button type="button" onClick={() => setModal(null)} className="inline-flex min-h-11 items-center rounded-full bg-[#FF6100] px-5 text-sm font-semibold text-white">
                  Listo
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
