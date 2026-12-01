import { CoffeeProduct, InventoryStatus, PublicCoffeeProduct } from './types';

/**
 * Elimina de cualquier objeto CoffeeProduct los campos estrictamente internos
 * (CREATOR y FARM) antes de renderizar en vistas públicas o exportar etiquetas.
 */
export function sanitizeCoffeeForPublic(coffee: CoffeeProduct): PublicCoffeeProduct {
  const { internalSourceOnly: _omitted, ...publicFields } = coffee;
  return publicFields;
}

export function sanitizeCatalogForPublic(coffees: CoffeeProduct[]): PublicCoffeeProduct[] {
  return coffees.map(sanitizeCoffeeForPublic);
}

/**
 * Formatea las existencias respetando la regla:
 * "Inventario desconocido se muestra 'Pendiente de registrar', no como cero confirmado."
 */
export function formatStockDisplay(stockUnits: number | null | undefined): string {
  if (stockUnits === null || stockUnits === undefined || Number.isNaN(stockUnits)) {
    return 'Pendiente de registrar';
  }
  if (stockUnits === 0) {
    return '0 unidades (agotado confirmado)';
  }
  return `${stockUnits} ${stockUnits === 1 ? 'unidad' : 'unidades'}`;
}

export function getInventoryStatusLabel(status: InventoryStatus): string {
  switch (status) {
    case 'pendiente_registrar':
      return 'Pendiente de registrar';
    case 'disponible':
      return 'Disponible (borrador)';
    case 'agotado':
      return 'Agotado';
    case 'edicion_limitada':
      return 'Edición limitada';
    case 'en_revision':
      return 'En revisión (posible duplicado)';
  }
}

/**
 * Verifica que ninguna cadena pública contenga los bloques CREATOR/FARM o valores prohibidos.
 */
export function containsRestrictedSourceInfo(text: string): boolean {
  const normalized = text.toLowerCase();
  return (
    normalized.includes('oswaldo toro') ||
    normalized.includes('finca los cedros') ||
    /\bcreator\b/i.test(text) ||
    /\bfarm\b/i.test(text)
  );
}

export function filterPublicCoffees(
  coffees: PublicCoffeeProduct[],
  query: string,
  filterKey: 'all' | '250g' | '150g' | 'competencia' | 'hidro-honey' | 'decaf' | 'christmas'
): PublicCoffeeProduct[] {
  const q = query.trim().toLowerCase();
  return coffees.filter((c) => {
    const matchesFilter =
      filterKey === 'all' ||
      (filterKey === '250g' && c.presentation === '250g') ||
      (filterKey === '150g' && c.presentation === '150g') ||
      (filterKey === 'competencia' && c.templateStyle === 'competencia') ||
      (filterKey === 'hidro-honey' && c.templateStyle === 'hidro-honey') ||
      (filterKey === 'decaf' && c.templateStyle === 'decaf') ||
      (filterKey === 'christmas' && c.templateStyle === 'christmas');

    if (!matchesFilter) return false;
    if (!q) return true;

    const haystack = [
      c.commercialName,
      c.variety,
      c.process,
      c.edition ?? '',
      c.tastingNotes,
      c.region ?? '',
      c.presentation,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function groupDuplicateReviewCoffees(coffees: CoffeeProduct[]): CoffeeProduct[][] {
  const groups = new Map<string, CoffeeProduct[]>();
  for (const coffee of coffees) {
    if (!coffee.duplicateReviewGroup) continue;
    const list = groups.get(coffee.duplicateReviewGroup) ?? [];
    list.push(coffee);
    groups.set(coffee.duplicateReviewGroup, list);
  }
  return Array.from(groups.values());
}
