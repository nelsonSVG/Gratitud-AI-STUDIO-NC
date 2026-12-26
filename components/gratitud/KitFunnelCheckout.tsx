'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Check, Plus, RotateCcw, TriangleAlert, X } from 'lucide-react';
import {
  formatCopFromCents,
  grindLabel,
  quoteKit,
  type GrindId,
  type KitQuote,
  type KitSelection,
  type CatalogPrice,
} from '@/lib/funnel/kit-offer';
import type { FunnelConfig } from '@/lib/funnel/store';
import {
  getUpsellVariantServerSnapshot,
  getUpsellVariantSnapshot,
  subscribeUpsellVariant,
  upsellTitle,
  type UpsellCopyVariant,
} from '@/lib/funnel/experiments';
import { buildCart, changeLineGrind, clearSelection, normalizeSelection, removeLine, setLineQuantity, type CartLine } from '@/lib/funnel/cart';
import {
  KIT_DRAFT_SCHEMA,
  clearDraft,
  createClientToken,
  draftHasContent,
  loadDraft,
  saveDraft,
  type DraftStorage,
  type KitDraft,
} from '@/lib/funnel/draft';
import type { FunnelCoffee } from '@/lib/funnel/types';
import { BrandPictogram } from '@/components/shared/BrandIcon';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { BrandDialog, BrandDialogActions } from '@/components/gratitud/BrandDialog';
import { BrandCard } from '@/components/gratitud/BrandCard';
import { BrandBadgePictogram, brandButtonPrimary, brandButtonSecondary } from '@/components/gratitud/BrandSurface';
import { GrindToggle } from './checkout/GrindToggle';
import { OrderLine } from './checkout/OrderLine';
import { QuantityStepper } from './checkout/QuantityStepper';
import { RestoreDraftDialog } from './checkout/RestoreDraftDialog';
import { SuggestionCard } from './checkout/SuggestionCard';

export type { FunnelCoffee };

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
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [quantity, setQuantity] = useState(1);
  const [grind, setGrind] = useState<GrindId>('grano');
  const [coffeeSlug, setCoffeeSlug] = useState<string>(includedSlug);
  const [modal, setModal] = useState<'swap' | 'extras' | 'reset' | null>(null);
  const [extras, setExtras] = useState<KitSelection['extras']>([]);
  const [upsellSlug, setUpsellSlug] = useState<string | null>(null);
  const [upsellQuantity, setUpsellQuantity] = useState(1);
  const [upsellGrind, setUpsellGrind] = useState<GrindId>('grano');
  const [suggestionStep, setSuggestionStep] = useState<0 | 1 | 2>(0);
  const [suggestionSeed, setSuggestionSeed] = useState(() => Math.floor(Math.random() * 997));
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
  const [clientToken, setClientToken] = useState('');
  const [restore, setRestore] = useState<{ dropped: string[] } | null>(null);
  const [undo, setUndo] = useState<{ message: string; previous: KitSelection } | null>(null);
  const [modalGrind, setModalGrind] = useState<Record<string, GrindId>>({});

  const maxQuantity = config.limits.maxQuantity;
  const maxExtras = config.limits.maxExtrasPerCoffee;
  const limits = useMemo(() => ({ maxQuantity, maxExtras }), [maxQuantity, maxExtras]);

  const storage = useMemo<DraftStorage | null>(
    () => (typeof window === 'undefined' ? null : window.localStorage),
    [],
  );
  const loadedRef = useRef(false);
  const completedRef = useRef(false);
  const draftRef = useRef<KitDraft | null>(null);

  const abVariant = useSyncExternalStore<UpsellCopyVariant>(
    subscribeUpsellVariant,
    getUpsellVariantSnapshot,
    getUpsellVariantServerSnapshot,
  );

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

  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(() => setUndo(null), 7000);
    return () => clearTimeout(timer);
  }, [undo]);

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
  const extrasPool = useMemo(
    () => purchasable.filter(coffee => !config.extras.excludedSlugs.includes(coffee.slug)),
    [purchasable, config.extras.excludedSlugs],
  );

  const selection = useMemo<KitSelection>(() => ({
    quantity,
    coffeeSlug,
    extras,
    upsellSlug,
    upsellQuantity,
    upsellGrind,
  }), [quantity, coffeeSlug, extras, upsellSlug, upsellQuantity, upsellGrind]);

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

  const cart = useMemo(() => buildCart(quote), [quote]);
  const baseLine = useMemo(() => cart.find(line => line.kind === 'base'), [cart]);
  const swapLine = useMemo(() => cart.find(line => line.kind === 'swap'), [cart]);
  const extraLines = useMemo(() => cart.filter(line => line.kind === 'extra'), [cart]);
  const upsellLine = useMemo(() => cart.find(line => line.kind === 'upsell'), [cart]);
  const otherLines = useMemo(
    () => cart.filter(line => line.kind === 'extra' || line.kind === 'upsell'),
    [cart],
  );

  function applySelection(next: KitSelection) {
    setQuantity(next.quantity);
    setCoffeeSlug(next.coffeeSlug ?? includedSlug);
    setExtras(next.extras);
    setUpsellSlug(next.upsellSlug);
    setUpsellQuantity(next.upsellQuantity ?? 1);
    setUpsellGrind(next.upsellGrind ?? 'grano');
    invalidateOrder();
  }

  function invalidateOrder() {
    setOrderState(current => (current.status === 'error' ? { status: 'idle' } : current));
  }

  function updateLineQuantity(line: CartLine, next: number) {
    if (next <= 0 && line.kind !== 'base' && line.kind !== 'swap') {
      removeWithUndo(line);
      return;
    }
    applySelection(setLineQuantity(selection, line, next, limits));
  }

  /** Quitar una línea sin modal: el aviso permite recuperarla durante unos segundos. */
  function removeWithUndo(line: CartLine) {
    setUndo({ message: `Quitamos ${line.label} de tu pedido.`, previous: selection });
    applySelection(removeLine(selection, line, includedSlug));
  }

  function undoRemoval() {
    if (!undo) return;
    applySelection(undo.previous);
    setUndo(null);
  }

  function updateLineGrind(line: CartLine, next: GrindId) {
    applySelection(changeLineGrind(selection, line, next, limits));
  }

  function removeCartLine(line: CartLine) {
    removeWithUndo(line);
  }

  const premiumPool = useMemo(() => {
    if (!config.upsell.enabled) return [];
    const inCart = new Set(extras.map(extra => extra.slug));
    const competition = purchasable.filter(coffee =>
      coffee.slug !== coffeeSlug
      && !inCart.has(coffee.slug)
      && (coffee.presentation.includes('150') || coffee.priceCents >= 13_000_000));
    const configured = purchasable.find(coffee => coffee.slug === config.upsell.slug);
    if (configured && configured.slug !== coffeeSlug && !inCart.has(configured.slug)) {
      return [configured, ...competition.filter(coffee => coffee.slug !== configured.slug)];
    }
    return competition.sort((a, b) => a.priceCents - b.priceCents);
  }, [purchasable, config.upsell, coffeeSlug, extras]);

  const alternativePool = useMemo(() => {
    if (!config.downsell.enabled) return [];
    const inCart = new Set(extras.map(extra => extra.slug));
    const configured = purchasable.find(coffee => coffee.slug === config.downsell.slug);
    const base = purchasable.filter(coffee =>
      coffee.slug !== includedSlug
      && coffee.slug !== coffeeSlug
      && !inCart.has(coffee.slug)
      && !premiumPool.some(premium => premium.slug === coffee.slug));
    if (configured && configured.slug !== coffeeSlug && !inCart.has(configured.slug) && !premiumPool.some(premium => premium.slug === configured.slug)) {
      return [configured, ...base.filter(coffee => coffee.slug !== configured.slug)];
    }
    return base;
  }, [purchasable, config.downsell, includedSlug, coffeeSlug, extras, premiumPool]);

  const suggested = useMemo(() => {
    if (upsellSlug || suggestionStep >= 2) return undefined;
    const pool = suggestionStep === 0
      ? (premiumPool.length ? premiumPool : alternativePool)
      : alternativePool;
    if (!pool.length) return undefined;
    return pool[suggestionSeed % pool.length];
  }, [upsellSlug, suggestionStep, suggestionSeed, premiumPool, alternativePool]);

  const acceptedCoffee = useMemo(
    () => (upsellSlug ? coffees.find(coffee => coffee.slug === upsellSlug) : undefined),
    [upsellSlug, coffees],
  );

  function declineSuggestion() {
    setUpsellGrind('grano');
    setUpsellQuantity(1);
    setSuggestionSeed(Math.floor(Math.random() * 997));
    setSuggestionStep(current => (current === 0 ? 1 : 2));
  }

  function acceptSuggestion() {
    if (!suggested) return;
    setUpsellSlug(suggested.slug);
    invalidateOrder();
  }

  function removeUpsell() {
    const label = coffees.find(coffee => coffee.slug === upsellSlug)?.name ?? 'la oferta';
    setUndo({ message: `Quitamos ${label} de tu pedido.`, previous: selection });
    setUpsellSlug(null);
    setUpsellQuantity(1);
    invalidateOrder();
  }

  const extraCount = extras.reduce((sum, extra) => sum + extra.quantity, 0);

  function adjustExtra(slug: string, lineGrind: GrindId, delta: number) {
    setExtras(current => {
      const index = current.findIndex(extra => extra.slug === slug && (extra.grind ?? lineGrind) === lineGrind);
      if (index < 0) {
        if (delta <= 0) return current;
        const name = coffees.find(coffee => coffee.slug === slug)?.name ?? slug;
        return [...current, { slug, name, quantity: 1, grind: lineGrind }];
      }
      const next = Math.max(0, Math.min(maxExtras, current[index].quantity + delta));
      if (next === 0) return current.filter((_, position) => position !== index);
      return current.map((extra, position) => (position === index ? { ...extra, quantity: next } : extra));
    });
    invalidateOrder();
  }

  function extraQuantity(slug: string, lineGrind: GrindId): number {
    return extras
      .filter(extra => extra.slug === slug && (extra.grind ?? lineGrind) === lineGrind)
      .reduce((sum, extra) => sum + extra.quantity, 0);
  }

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
  const grindText = GRIND.find(option => option.id === grind)?.label ?? 'En grano';
  const finalQuote = lockedQuote && lockedQuote.totalCents === quote.totalCents ? lockedQuote : quote;
  const selectedCoffee = coffeeSlug === includedSlug ? null : prices.get(coffeeSlug);
  const selectedCoffeeData = coffees.find(coffee => coffee.slug === coffeeSlug)
    ?? coffees.find(coffee => coffee.slug === includedSlug);
  const baseQuantity = baseLine?.quantity ?? quantity;
  /** Un pedido guardado se muestra como resumen: sin edición para no desincronizar el WhatsApp ya generado. */
  const orderLocked = orderState.status === 'saved';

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
    if (index === step || orderState.status === 'saved') return;
    if (index >= 1 && !validateKitStep()) return;
    if (index === 2) {
      goToReview();
      return;
    }
    if (index < 2) invalidateOrder();
    setStep(index as 0 | 1);
  }

  const kitBaseCents = baseLine?.totalCents ?? kitPriceCents;
  const swapDeltaCents = swapLine?.totalCents ?? 0;
  const kitFinalCents = kitBaseCents + swapDeltaCents;
  const kitLabel = selectedCoffee ? `Kit Navidad con café ${selectedCoffee.name}` : 'Kit Navidad';

  function isValidEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  const buildDraft = useCallback((): KitDraft => ({
    schema: KIT_DRAFT_SCHEMA,
    updatedAt: Date.now(),
    step,
    selection,
    grind,
    fulfillment,
    city,
    address,
    note,
    customerName,
    customerPhone,
    customerEmail,
    suggestionSeed,
    clientToken,
  }), [
    step, selection, grind, fulfillment, city, address, note,
    customerName, customerPhone, customerEmail, suggestionSeed, clientToken,
  ]);

  // Restaurar antes de guardar: el ref evita que el primer guardado pise el borrador.
  // Se lee `localStorage` una sola vez al montar; el HTML del servidor no puede
  // conocer el borrador, así que la restauración ocurre después de hidratar.
  useEffect(() => {
    const now = Date.now();
    const draft = storage ? loadDraft(storage, now) : null;
    if (draft) {
      const normalized = normalizeSelection(draft.selection, {
        prices,
        includedSlug,
        maxQuantity,
        maxExtras,
      });
      const { selection: restored } = normalized;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Lectura única del borrador al montar; el servidor no puede conocer `localStorage` y restaurarlo antes provocaría un desajuste de hidratación.
      setQuantity(restored.quantity);
      setCoffeeSlug(restored.coffeeSlug ?? includedSlug);
      setExtras(restored.extras);
      setUpsellSlug(restored.upsellSlug);
      setUpsellQuantity(restored.upsellQuantity ?? 1);
      setUpsellGrind(restored.upsellGrind ?? 'grano');
      setGrind(draft.grind);
      setFulfillment(draft.fulfillment);
      setCity(draft.city);
      setAddress(draft.address);
      setNote(draft.note);
      setCustomerName(draft.customerName);
      setCustomerPhone(draft.customerPhone);
      setCustomerEmail(draft.customerEmail);
      setSuggestionSeed(draft.suggestionSeed);
      setStep(draft.step);
      setClientToken(draft.clientToken || createClientToken());
      if (draftHasContent(draft, includedSlug) || normalized.dropped.length > 0) {
        setRestore({ dropped: normalized.dropped });
      }
    } else {
      setClientToken(createClientToken());
    }
    loadedRef.current = true;
  }, [storage, prices, includedSlug, maxQuantity, maxExtras]);

  useEffect(() => {
    if (!loadedRef.current || !storage || completedRef.current) return;
    const draft = buildDraft();
    if (!draftHasContent(draft, includedSlug)) {
      draftRef.current = null;
      clearDraft(storage);
      return;
    }
    draftRef.current = draft;
    const timer = setTimeout(() => saveDraft(storage, draft), 400);
    return () => clearTimeout(timer);
  }, [storage, buildDraft, includedSlug]);

  useEffect(() => {
    if (!storage) return;
    const flush = () => {
      if (draftRef.current && !completedRef.current) saveDraft(storage, draftRef.current);
    };
    window.addEventListener('pagehide', flush);
    return () => window.removeEventListener('pagehide', flush);
  }, [storage]);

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
          name: customerName,
          phone: customerPhone,
          email: customerEmail,
          paymentMethod: 'whatsapp',
          abVariant,
          clientToken,
        }),
      });
      const data = await response.json() as {
        order?: { code: string };
        whatsappUrl?: string;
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

      // El pedido quedó guardado: el borrador ya no sirve y se descarta para
      // que una recarga no reviva un carrito que ya se convirtió en pedido.
      completedRef.current = true;
      draftRef.current = null;
      if (storage) clearDraft(storage);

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

  function startNewOrder() {
    completedRef.current = false;
    draftRef.current = null;
    applySelection(clearSelection(includedSlug));
    setUpsellQuantity(1);
    setUpsellSlug(null);
    setNote('');
    setClientToken(createClientToken());
    setStep(0);
    setLockedQuote(null);
    setOrderState({ status: 'idle' });
    if (storage) clearDraft(storage);
  }

  function resetAll() {
    completedRef.current = false;
    draftRef.current = null;
    setQuantity(1);
    setCoffeeSlug(includedSlug);
    setExtras([]);
    setUpsellSlug(null);
    setUpsellQuantity(1);
    setUpsellGrind('grano');
    setGrind('grano');
    setSuggestionStep(0);
    setSuggestionSeed(Math.floor(Math.random() * 997));
    setFulfillment('shipping');
    setCity('');
    setAddress('');
    setNote('');
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setStep(0);
    setLockedQuote(null);
    setQuoteError('');
    setModal(null);
    setAlert(null);
    setUndo(null);
    setRestore(null);
    setClientToken(createClientToken());
    setOrderState({ status: 'idle' });
    if (storage) clearDraft(storage);
  }

  function formatLineTotal(totalCents: number, kind: string): string {
    if (kind === 'swap') {
      const sign = totalCents >= 0 ? '+' : '−';
      return `${sign}${formatCopFromCents(Math.abs(totalCents))}`;
    }
    return formatCopFromCents(totalCents);
  }

  function coffeeOf(line: CartLine): FunnelCoffee | undefined {
    return line.slug ? coffees.find(coffee => coffee.slug === line.slug) : undefined;
  }

  /**
   * Miniatura de una línea del carrito.
   *
   * `box` describe el tamaño real donde se pinta la imagen: la tarjeta del paso 3
   * (96 px) o la lista lateral (32 px). Sin ese dato `next/image` elegía un
   * archivo de 64 px para la tarjeta y se veía borroso al ampliarlo.
   */
  function lineThumbnail(line: CartLine, box: 'sm' | 'md' = 'md') {
    if (line.kind === 'base') {
      return (
        <Image
          src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp"
          alt=""
          width={192}
          height={152}
          sizes={box === 'md' ? '80px' : '32px'}
          quality={90}
          aria-hidden="true"
          className="h-full w-full object-contain"
        />
      );
    }
    const coffee = coffeeOf(line);
    if (!coffee) return null;
    return <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="sm" className="w-full" />;
  }

  function productSummary(readOnly = false) {
    return (
            <ul className="mt-4 space-y-3 border-t border-[#E4E2DC] pt-4 text-base text-[#45443F]">
              {baseLine && (
                <li className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className={`flex ${readOnly ? 'h-14 w-14' : 'h-8 w-8'} shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#F3F1EA] p-0.5`}>
                      {lineThumbnail(baseLine, readOnly ? 'md' : 'sm')}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate">{kitLabel} × {baseLine.quantity}</span>
                      <span className="block text-sm text-[#56554E]">{grindText}</span>
                      {swapLine && <span className="block text-sm text-[#56554E]">antes <span className="tabular-nums line-through">{formatCopFromCents(kitBaseCents)}</span></span>}
                      {swapLine && <span className="block text-xs font-semibold text-[#FF6100]">Cambio de café · diferencia {formatLineTotal(swapDeltaCents, 'swap')}</span>}
                    </span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-[#20201D]">{formatCopFromCents(kitFinalCents)}</span>
                </li>
              )}
              {otherLines.map(line => (
                <li key={line.key} className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className={`flex ${readOnly ? 'h-14 w-14' : 'h-8 w-8'} shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#F3F1EA] p-0.5`}>
                      {lineThumbnail(line, 'sm')}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate">{line.label} × {line.quantity}</span>
                      {line.grind && <span className="block text-sm text-[#56554E]">{grindLabel(line.grind)}</span>}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    <span className="tabular-nums">{formatCopFromCents(line.totalCents)}</span>
                    {!readOnly && !orderLocked && (
                      <button
                        type="button"
                        onClick={() => removeCartLine(line)}
                        aria-label={`Quitar ${line.label} del pedido`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#8A857C] transition-colors hover:bg-[#FFF1EA] hover:text-[#8A4B00]"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                      </button>
                    )}
                  </span>
                </li>
              ))}
            </ul>
    );
  }

  const droppedNames = restore?.dropped.map(slug => coffees.find(coffee => coffee.slug === slug)?.name ?? slug) ?? [];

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
                      src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/productos/kit-navidad/combo-completo.webp"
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
                      <div className="mt-2">
                        <QuantityStepper
                          value={quantity}
                          min={1}
                          max={maxQuantity}
                          onDecrease={() => { setQuantity(q => Math.max(1, q - 1)); invalidateOrder(); }}
                          onIncrease={() => { setQuantity(q => Math.min(maxQuantity, q + 1)); invalidateOrder(); }}
                          label="Kit Navidad"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <div className="grid gap-4 sm:grid-cols-2">
                <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5">
                  <h2 className="text-lg font-semibold sm:text-xl">¿Cómo quieres el café?</h2>
                  <p className="mt-1 text-base leading-relaxed text-[#56554E]">Así lo preparamos antes de despachar.</p>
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
                          <span className="block text-sm leading-relaxed text-[#56554E]">{option.detail}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5">
                  <h2 className="text-lg font-semibold sm:text-xl">¿Cómo lo recibes?</h2>
                  <p className="mt-1 text-base leading-relaxed text-[#56554E]">Elige una opción.</p>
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
                          <span className="block text-sm leading-relaxed text-[#56554E]">{detail}</span>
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
                      <input value={city} onChange={event => { setCity(event.target.value); invalidateOrder(); }} autoComplete="address-level2" className="mt-1 min-h-11 w-full rounded-xl border border-[#E4E2DC] px-3 text-base font-normal" />
                    </label>
                    <label className="text-sm font-semibold">
                      Dirección
                      <input value={address} onChange={event => { setAddress(event.target.value); invalidateOrder(); }} autoComplete="street-address" className="mt-1 min-h-11 w-full rounded-xl border border-[#E4E2DC] px-3 text-base font-normal" />
                    </label>
                  </div>
                </section>
              )}

              <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5">
                <h2 className="text-lg font-semibold sm:text-xl">El café del kit</h2>
                <p className="mt-1 text-base leading-relaxed text-[#56554E]">Incluye Ancestros de 250 g. Si prefieres otro, lo cambias aquí.</p>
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
              <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5 sm:p-6">
                <h2 className="text-xl font-bold sm:text-2xl">¿Sumamos algo a tu pedido?</h2>
                <p className="mt-1 text-base leading-relaxed text-[#56554E]">Estrena tu máquina espresso con nuevos sabores, guarda una bolsa para después o comparte café con alguien especial.</p>

              {extraLines.length > 0 && (
                <div className="mt-5 border-t border-[#E4E2DC] pt-4">
                  <h3 className="text-lg font-semibold">En tu pedido hasta ahora</h3>
                  <p className="mt-1 text-base leading-relaxed text-[#56554E]">
                    {extraCount === 1 ? 'Una bolsa adicional' : `${extraCount} bolsas adicionales`}. Ajusta la cantidad o quita lo que no quieras.
                  </p>
                  <ul className="mt-2 divide-y divide-[#E4E2DC]">
                    {extraLines.map(line => (
                      <li key={line.key} className="py-3">
                        <OrderLine
                          line={line}
                          coffee={coffeeOf(line)}
                          title={line.label}
                          detail={line.detail}
                          max={maxExtras}
                          onQuantity={next => updateLineQuantity(line, next)}
                          onGrind={next => updateLineGrind(line, next)}
                          onRemove={() => removeCartLine(line)}
                          compact
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {acceptedCoffee ? (
                <SuggestionCard
                  coffee={acceptedCoffee}
                  variant={abVariant}
                  phase={suggestionStep === 0 ? 'primary' : 'alternative'}
                  quantity={upsellLine?.quantity ?? upsellQuantity}
                  grind={upsellGrind}
                  max={maxExtras}
                  accepted
                  onQuantity={next => { setUpsellQuantity(next); invalidateOrder(); }}
                  onGrind={next => { setUpsellGrind(next); invalidateOrder(); }}
                  onAccept={acceptSuggestion}
                  onDecline={declineSuggestion}
                  onRemove={removeUpsell}
                />
              ) : suggested ? (
                <SuggestionCard
                  coffee={suggested}
                  variant={abVariant}
                  phase={suggestionStep === 0 ? 'primary' : 'alternative'}
                  quantity={upsellQuantity}
                  grind={upsellGrind}
                  max={maxExtras}
                  accepted={false}
                  onQuantity={next => { setUpsellQuantity(next); invalidateOrder(); }}
                  onGrind={next => { setUpsellGrind(next); invalidateOrder(); }}
                  onAccept={acceptSuggestion}
                  onDecline={declineSuggestion}
                  onRemove={removeUpsell}
                />
              ) : null}
              {config.extras.enabled && (
                <div className="mt-5 border-t border-[#E4E2DC] pt-4">
                  <p className="mb-3 text-base text-[#56554E]">También puedes elegir otros cafés para tu pedido.</p>
                  <button type="button" onClick={() => setModal('extras')} className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#FF6100] bg-white px-5 text-base font-semibold text-[#20201D] transition hover:bg-[#FFF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]">
                    <Plus className="h-4 w-4 text-[#FF6100]" aria-hidden="true" /> Agregar otro café
                  </button>
                </div>
              )}
              </section>
            </>
          )}

          {step === 2 && (
            <section className="rounded-[22px] border border-[#E4E2DC] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-xl font-bold sm:text-2xl">Revisa tu pedido</h2>
                <button
                  type="button"
                  onClick={() => setModal('reset')}
                  className="min-h-11 rounded-full px-2 text-sm font-semibold text-[#56554E] underline underline-offset-4 transition hover:text-[#20201D]"
                >
                  Empezar de nuevo
                </button>
              </div>
              <ul className="mt-4 divide-y divide-[#E4E2DC]">
                {baseLine && (
                  <li className="py-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F3F1EA] p-2">
                        {lineThumbnail(baseLine, 'md')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-semibold leading-tight">{kitLabel}</p>
                        <p className="mt-1 text-base leading-relaxed text-[#56554E]">
                          {swapLine ? swapLine.detail : baseLine.detail}
                        </p>
                        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          {!swapLine && <p className="text-lg font-semibold tabular-nums">{formatCopFromCents(baseLine.totalCents)}</p>}
                        </div>
                        {swapLine && (
                          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <span className="text-sm text-[#56554E]">
                              antes <span className="tabular-nums line-through">{formatCopFromCents(kitBaseCents)}</span>
                            </span>
                            <span className="text-xl font-bold tabular-nums">{formatCopFromCents(kitFinalCents)}</span>
                            <span className="w-full text-xs font-semibold text-[#FF6100]">
                              Diferencia {formatLineTotal(swapDeltaCents, 'swap')}
                            </span>
                          </div>
                        )}

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {orderLocked ? (
                            <p className="text-sm font-semibold text-[#56554E]">
                              {baseQuantity} {baseQuantity === 1 ? 'kit' : 'kits'} · {grindText}
                            </p>
                          ) : (
                            <>
                              <QuantityStepper
                                value={baseQuantity}
                                min={1}
                                max={maxQuantity}
                                onDecrease={() => updateLineQuantity(baseLine, baseQuantity - 1)}
                                onIncrease={() => updateLineQuantity(baseLine, baseQuantity + 1)}
                                label={kitLabel}
                                size="sm"
                              />
                              <button
                                type="button"
                                onClick={() => setModal('swap')}
                                className="inline-flex min-h-10 items-center rounded-full border border-[#E4E2DC] px-3 text-sm font-semibold text-[#56554E] transition hover:bg-[#FAF9F5]"
                              >
                                Cambiar café
                              </button>
                              {swapLine && (
                                <button
                                  type="button"
                                  onClick={() => removeCartLine(swapLine)}
                                  className="inline-flex min-h-10 items-center rounded-full border border-[#E4E2DC] px-3 text-sm font-semibold text-[#56554E] transition hover:bg-[#FAF9F5]"
                                >
                                  Volver a Ancestros
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                )}

                {otherLines.map(line => (
                  <li key={line.key} className="py-4">
                    <OrderLine
                      line={line}
                      coffee={coffeeOf(line)}
                      title={line.label}
                      detail={line.detail}
                      max={maxExtras}
                      onQuantity={next => updateLineQuantity(line, next)}
                      onGrind={next => updateLineGrind(line, next)}
                      onRemove={() => removeCartLine(line)}
                      readOnly={orderLocked}
                    />
                  </li>
                ))}
              </ul>

              {config.extras.enabled && !orderLocked && (
                <button
                  type="button"
                  onClick={() => setModal('extras')}
                  className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-[#FF6100] transition hover:bg-[#FFF6F0]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  Agregar más café
                </button>
              )}

              <BrandCard
                layout="inline"
                className="mt-4"
                icon={<BrandBadgePictogram name={pickup ? 'pickup' : 'delivery'} size={56} />}
                title={pickup ? 'Recoges en Gratitud' : 'Envío a domicilio'}
                titleAs="h3"
                description={
                  <>
                    {pickup ? 'Cra. 82 #23D-23, Modelia, Bogotá. Sin costo.' : `${city.trim()} · ${address.trim()}`}
                    <br />
                    Molienda del kit: <span className="font-semibold text-[#20201D]">{grindText}</span>
                  </>
                }
              />

              <div className="mt-5">
                <h3 className="text-base font-semibold">Tus datos</h3>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm font-semibold">
                    Nombre
                    <input
                      value={customerName}
                      readOnly={orderLocked}
                      onChange={event => { setCustomerName(event.target.value); invalidateOrder(); }}
                      autoComplete="name"
                      className="mt-1 min-h-12 w-full rounded-xl border border-[#E4E2DC] px-3 text-base font-normal"
                    />
                  </label>
                  <label className="block text-sm font-semibold">
                    Teléfono
                    <input
                      value={customerPhone}
                      readOnly={orderLocked}
                      onChange={event => { setCustomerPhone(event.target.value); invalidateOrder(); }}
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
                      readOnly={orderLocked}
                      onChange={event => { setCustomerEmail(event.target.value); invalidateOrder(); }}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className="mt-1 min-h-12 w-full rounded-xl border border-[#E4E2DC] px-3 text-base font-normal"
                    />
                  </label>
                </div>
              </div>

              {orderState.status !== 'saved' && (
                <BrandCard
                  layout="inline"
                  className="mt-5"
                  icon={<BrandBadgePictogram name="whatsapp" size={56} />}
                  title="Confirmas por WhatsApp"
                  titleAs="h3"
                  description={`Guardamos tu pedido y te escribimos para coordinar la entrega. ${pickup ? 'Pagas al recoger.' : 'Pagas al recibir.'}`}
                />
              )}

              <label className="mt-5 block text-sm font-semibold">
                Nota para el pedido (opcional)
                <textarea value={note} readOnly={orderLocked} onChange={event => { setNote(event.target.value); invalidateOrder(); }} rows={2} placeholder="Barrio, fecha de entrega o una indicación" className="mt-1.5 w-full rounded-xl border border-[#E4E2DC] px-3 py-2 text-base font-normal" />
              </label>

              {quoteError && <p role="alert" className="mt-3 text-sm font-semibold text-[#8A4B00]">{quoteError}</p>}

              {orderState.status === 'saved' && (
                <BrandCard
                  layout="inline"
                  className="mt-5"
                  icon={<BrandBadgePictogram name="order-confirmed" size={56} />}
                  title={orderState.code ? `Pedido ${orderState.code} guardado` : 'Tu pedido quedó guardado'}
                  titleAs="h3"
                  description="Abrimos WhatsApp para confirmar la entrega y el pago. Si necesitas cambiar algo, empieza un pedido nuevo."
                  footer={
                    <div className="flex flex-wrap gap-x-5 gap-y-1">
                      {orderState.whatsappUrl && (
                        <a
                          href={orderState.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#FF6100] underline underline-offset-4"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Abrir WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={startNewOrder}
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-[#56554E] underline underline-offset-4 transition hover:text-[#20201D]"
                      >
                        Hacer un pedido nuevo
                      </button>
                    </div>
                  }
                />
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
            {step > 0 && !orderLocked && (
              <button type="button" onClick={() => { invalidateOrder(); setStep((step - 1) as 0 | 1); }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E4E2DC] px-5 text-sm font-semibold text-[#56554E] transition hover:bg-white">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                Atrás
              </button>
            )}
          </div>
          {step === 0 && !deliveryReady && <p className="text-sm text-[#56554E]">Completa ciudad y dirección para continuar.</p>}
        </div>

        <aside className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-24 rounded-[22px] border border-[#E4E2DC] bg-white p-5 sm:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#5E5B54]">Total de productos</p>
            <p className="mt-1 text-[2.125rem] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-[#FF6100]">
              {formatCopFromCents(finalQuote.totalCents)}
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#56554E]">
              {pickup
                ? 'Recoger en Gratitud: Cra. 82 #23D-23, Modelia, Bogotá. Sin costo.'
                : 'El envío se paga al recibir y depende de tu ciudad.'}
            </p>
            {productSummary()}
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
                  <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={submitOrder}
                  disabled={orderState.status === 'saving' || orderState.status === 'saved'}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FF6100] px-6 text-base font-semibold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {orderState.status === 'saving' ? 'Guardando pedido…' : 'Confirmar por WhatsApp'}
                  <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                </button>
              )}
              <p className="mt-3 text-center text-sm leading-relaxed text-[#5E5B54]">
                No se cobra en línea. Confirmamos la entrega y el pago por WhatsApp.
              </p>
              {step > 0 && !orderLocked && (
                <button
                  type="button"
                  onClick={() => setModal('reset')}
                  className="mt-3 w-full rounded-full py-2 text-center text-sm font-semibold text-[#56554E] underline underline-offset-4 transition hover:text-[#20201D]"
                >
                  Empezar de nuevo
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E2DC] bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center gap-2">
          {step > 0 && step < 2 && !orderLocked && (
            <button
              type="button"
              onClick={() => { invalidateOrder(); setStep((step - 1) as 0 | 1); }}
              aria-label="Volver un paso"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E4E2DC] text-[#56554E]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#5E5B54]">Total</p>
            <p className="text-lg font-extrabold leading-none tabular-nums text-[#FF6100]">{formatCopFromCents(finalQuote.totalCents)}</p>
          </div>
          {step === 0 ? (
            <button type="button" onClick={advanceFromKit} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-5 text-base font-semibold text-white">
              Continuar
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          ) : step === 1 ? (
            <button type="button" onClick={goToReview} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-5 text-base font-semibold text-white">
              Revisar
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          ) : orderState.status === 'saved' && orderState.whatsappUrl ? (
            <a
              href={orderState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-4 text-base font-semibold text-white"
              aria-label="Abrir WhatsApp"
            >
              WhatsApp
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            </a>
          ) : (
            <button
              type="button"
              onClick={submitOrder}
              disabled={orderState.status === 'saving' || orderState.status === 'saved'}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FF6100] px-4 text-base font-semibold text-white disabled:opacity-60"
            >
              {orderState.status === 'saving' ? 'Guardando…' : 'Confirmar por WhatsApp'}
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            </button>
          )}
        </div>
      </div>

      {undo && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[92px] z-40 flex justify-center px-4 lg:bottom-6">
          <div
            role="status"
            className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-full bg-[#20201D] px-4 py-2.5 text-sm text-white shadow-lg"
          >
            <p className="min-w-0 flex-1 truncate">{undo.message}</p>
            <button
              type="button"
              onClick={undoRemoval}
              className="shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold text-[#FFB27A] underline underline-offset-4 transition hover:text-white"
            >
              Deshacer
            </button>
          </div>
        </div>
      )}

      {restore && (
        <RestoreDraftDialog
          products={productSummary(true)}
          pickup={pickup}
          city={city}
          totalCents={finalQuote.totalCents}
          dropped={droppedNames}
          onResume={() => setRestore(null)}
          onStartOver={() => setModal('reset')}
        />
      )}

      {alert && (
        <BrandDialog
          id="checkout-alert-title"
          icon={<TriangleAlert className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />}
          eyebrow={alert.items.length === 1 ? 'Falta un dato' : 'Faltan algunos datos'}
          title={alert.title}
          description="Necesitamos esto para seguir con tu pedido."
          onClose={() => setAlert(null)}
          footer={
            <BrandDialogActions>
              <button type="button" onClick={() => setAlert(null)} className={brandButtonPrimary}>
                Entendido
              </button>
            </BrandDialogActions>
          }
        >
          <ul className="space-y-2">
            {alert.items.map(item => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-[#EDE6D9] bg-[#FBF8F1] px-3.5 py-2.5 text-base font-medium text-[#3F3A2E]"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6100]" />
                {item}
              </li>
            ))}
          </ul>
        </BrandDialog>
      )}

      {modal === 'reset' && (
        <BrandDialog
          id="checkout-reset-title"
          icon={<RotateCcw className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />}
          eyebrow="Empezar de nuevo"
          title="¿Vaciar este pedido?"
          description="Se borra lo que llevas: café adicional, entrega y datos de contacto. El kit vuelve a su precio base."
          onClose={() => setModal(null)}
          footer={
            <BrandDialogActions>
              <button type="button" onClick={resetAll} className={brandButtonPrimary}>
                Sí, vaciar el pedido
              </button>
              <button type="button" onClick={() => setModal(null)} className={brandButtonSecondary}>
                Seguir con mi pedido
              </button>
            </BrandDialogActions>
          }
        />
      )}

      {modal && modal !== 'reset' && (
        <BrandDialog
          id="coffee-dialog-title"
          size="md"
          icon={<BrandBadgePictogram name="coffee-bag" />}
          eyebrow=""
          title={modal === 'swap' ? 'Elige el café del kit' : 'Agrega café a tu pedido'}
          description={
            modal === 'swap'
              ? `Ancestros (${formatCopFromCents(includedCents)}) viene incluido. Si eliges otro, restamos ese valor y pagas solo la diferencia.`
              : 'Elige la molienda y cuántas bolsas quieres de cada café.'
          }
          onClose={() => setModal(null)}
          closeButton
          footer={
            modal === 'swap' ? (
              <p className="text-base leading-relaxed text-[#56554E]">
                Esto no agrega una bolsa: cambia el café que ya viene en el kit. Si eliges uno más costoso, solo pagas la diferencia.
              </p>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-[#56554E]">
                  {extraCount === 0 ? 'Sin bolsas nuevas' : `${extraCount} bolsa${extraCount === 1 ? '' : 's'}`}
                </p>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#FF6100] px-7 text-base font-semibold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6100]"
                >
                  Listo
                </button>
              </div>
            )
          }
        >
          <ul className="space-y-2">
            {modal === 'swap' ? purchasable.map(coffee => {
              const active = coffeeSlug === coffee.slug;
              const delta = coffee.priceCents - includedCents;
              return (
                <li key={coffee.slug}>
                  <button
                    type="button"
                    onClick={() => { setCoffeeSlug(coffee.slug); setModal(null); invalidateOrder(); }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                      active ? 'border-[#FF6100] bg-[#FFF6F0]' : 'border-[#E4E2DC] hover:bg-[#FAF9F5]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#F3F1EA] p-1">
                        <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="sm" className="w-full" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-base font-semibold">{coffee.name}</span>
                        <span className="block text-sm leading-relaxed text-[#56554E]">{coffee.presentation}</span>
                      </span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-sm tabular-nums text-[#56554E]">Precio {formatCopFromCents(coffee.priceCents)}</span>
                      <span className={`block text-sm font-semibold tabular-nums ${coffee.slug === includedSlug ? 'text-[#56554E]' : 'text-[#FF6100]'}`}>
                        {coffee.slug === includedSlug ? 'Incluido en el kit' : delta > 0 ? `Diferencia +${formatCopFromCents(delta)}` : 'Sin diferencia'}
                      </span>
                    </span>
                  </button>
                </li>
              );
            }) : extrasPool.map(coffee => {
              const lineGrind = modalGrind[coffee.slug] ?? grind;
              const current = extraQuantity(coffee.slug, lineGrind);
              return (
                <li key={coffee.slug} className={`rounded-xl border p-3 ${current > 0 ? 'border-[#FF6100] bg-[#FFF6F0]' : 'border-[#E4E2DC]'}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#F3F1EA] p-1">
                        <StudioBagMockup labelConfig={coffee.label} finish={coffee.finish} size="sm" className="w-full" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-base font-semibold">{coffee.name}</p>
                        <p className="text-sm text-[#5A5A56]">{coffee.presentation} · {formatCopFromCents(coffee.priceCents)}</p>
                      </div>
                    </div>
                    <QuantityStepper
                      value={current}
                      min={0}
                      max={maxExtras}
                      onDecrease={() => adjustExtra(coffee.slug, lineGrind, -1)}
                      onIncrease={() => adjustExtra(coffee.slug, lineGrind, 1)}
                      label={`${coffee.name} ${lineGrind === 'grano' ? 'en grano' : 'molido'}`}
                      size="sm"
                    />
                  </div>
                  <div className="mt-2">
                    <GrindToggle
                      value={lineGrind}
                      onChange={next => setModalGrind(currentMap => ({ ...currentMap, [coffee.slug]: next }))}
                      label={coffee.name}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </BrandDialog>
      )}
    </div>
  );
}
