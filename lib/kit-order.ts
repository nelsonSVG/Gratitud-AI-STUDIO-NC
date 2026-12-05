import { formatCoffeeFormatSummary, type BeanFormat, type GrindTechniqueId, type OrderBagItem } from './commerce';
import type { MeditationKitRuntime } from './kit-client';

export function buildKitOrderItem(kit: MeditationKitRuntime, coffeeId: string, format: BeanFormat, grind?: GrindTechniqueId): Omit<OrderBagItem, 'lineId'> {
  if (kit.stockUnits === 0) throw new Error('El kit está agotado.');
  const coffee = kit.coffeeChoices.find(item => item.id === coffeeId);
  if ((coffeeId && !coffee) || (coffee && (coffee.stockUnits === 0 || !/^250\s*g$/i.test(coffee.presentation)))) {
    throw new Error('Elige un café disponible de 250 g para el kit.');
  }
  return {
    productType: 'meditation-kit',
    productId: `meditation-kit::${coffeeId || 'por-confirmar'}::${format}::${format === 'molido' ? grind ?? 'v60-origami' : ''}`,
    title: kit.product.name, subtitle: 'Edición ritual de 7 elementos',
    presentation: 'Caja ritual con café de 250 g', quantity: 1,
    notes: coffee ? `Café incluido: ${coffee.commercialName} (${coffee.variety}), 250 g. ${formatCoffeeFormatSummary(format, grind)}. Confirmar disponibilidad con Felipe.`
      : 'Café incluido de 250 g por confirmar con Felipe.',
  };
}
