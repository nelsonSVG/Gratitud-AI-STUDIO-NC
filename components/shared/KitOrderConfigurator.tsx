'use client';

import { useState } from 'react';
import { useCatalogStore } from '@/lib/catalog-store';
import { GRIND_TECHNIQUES, type BeanFormat, type GrindTechniqueId } from '@/lib/commerce';
import { buildKitOrderItem } from '@/lib/kit-order';
import type { MeditationKitRuntime } from '@/lib/kit-client';

export function useKitOrder(kit: MeditationKitRuntime) {
  const { addToOrderBag, setIsBagOpen } = useCatalogStore();
  const [added, setAdded] = useState(false);
  const [coffeeId, setCoffeeId] = useState(kit.defaultCoffeeId ?? kit.coffeeChoices[0]?.id ?? '');
  const [beanFormat, setBeanFormat] = useState<BeanFormat>('en-grano');
  const [grind, setGrind] = useState<GrindTechniqueId>('v60-origami');
  const selectedCoffee = kit.coffeeChoices.find(coffee => coffee.id === coffeeId);
  const canOrder = kit.stockUnits !== 0 && (!selectedCoffee || selectedCoffee.stockUnits !== 0);
  function handleAddKit() {
    if (!canOrder) return;
    addToOrderBag(buildKitOrderItem(kit, coffeeId, beanFormat, grind));
    setAdded(true); setIsBagOpen(true);
  }
  return { added, canOrder, handleAddKit, selection: { coffeeId, setCoffeeId, beanFormat, setBeanFormat, grind, setGrind } };
}

export function KitCoffeeSelection({ kit, selection }: { kit: MeditationKitRuntime; selection: ReturnType<typeof useKitOrder>['selection'] }) {
  const field = 'mt-2 min-h-11 w-full rounded-lg border border-[var(--color-rule)] bg-white px-3 text-sm';
  return <div className="space-y-4 border-t border-[var(--color-rule)] pt-5">
    <label className="block text-sm font-semibold">Café incluido (250 g)
      <select value={selection.coffeeId} onChange={event => selection.setCoffeeId(event.target.value)} className={field}>
        {!kit.coffeeChoices.length && <option value="">Por confirmar con Felipe</option>}
        {kit.coffeeChoices.map(coffee => <option key={coffee.id} value={coffee.id}>{coffee.commercialName} · {coffee.variety}</option>)}
      </select>
    </label>
    {kit.coffeeChoices.length > 0 && <>
      <label className="block text-sm font-semibold">Preparación
        <select value={selection.beanFormat} onChange={event => selection.setBeanFormat(event.target.value as BeanFormat)} className={field}>
          <option value="en-grano">En grano entero</option><option value="molido">Molido para mi método</option>
        </select>
      </label>
      {selection.beanFormat === 'molido' && <label className="block text-sm font-semibold">Método de preparación
        <select value={selection.grind} onChange={event => selection.setGrind(event.target.value as GrindTechniqueId)} className={field}>
          {GRIND_TECHNIQUES.map(method => <option key={method.id} value={method.id}>{method.label}</option>)}
        </select>
      </label>}
    </>}
    <p className="text-xs text-[var(--color-ink-muted)]">El kit conserva sus siete elementos. Felipe confirma el café elegido, la disponibilidad y cualquier diferencia de precio antes del pago.</p>
    {kit.stockUnits === 0 && <p role="status" className="text-sm font-semibold">El kit está agotado por ahora.</p>}
  </div>;
}
