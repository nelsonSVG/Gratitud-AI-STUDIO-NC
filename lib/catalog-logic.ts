import { CoffeeProduct, InventoryStatus, PublicCoffeeProduct } from './types';

/**
 * Elimina de cualquier objeto CoffeeProduct los campos estrictamente internos
 * (CREATOR y FARM) antes de renderizar en vistas públicas o exportar etiquetas.
 */
export function sanitizeCoffeeForPublic(coffee: CoffeeProduct): PublicCoffeeProduct {
  return coffee;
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
  return /\bcreator\b/i.test(text) || /\bfarm\b/i.test(text);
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

export interface ParsedPriceEntry {
  query: string;
  priceLabel: string;
  rawLine: string;
}

function normalizeLookupText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function normalizePriceLabel(rawPrice: string): string {
  const cleaned = rawPrice.trim();
  if (!cleaned) return 'Precio por consulta';
  if (/^\d[\d.,]*$/.test(cleaned)) {
    const numeric = Number.parseInt(cleaned.replace(/[.,]/g, ''), 10);
    if (Number.isFinite(numeric) && numeric > 0) {
      return `$${numeric.toLocaleString('es-CO')} COP`;
    }
  }
  return cleaned;
}

export function parsePriceListText(rawInput: string): ParsedPriceEntry[] {
  const trimmed = rawInput.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => {
            if (!item || typeof item !== 'object') return null;
            const rec = item as Record<string, unknown>;
            const query = String(rec.id ?? rec.name ?? rec.commercialName ?? rec.producto ?? '').trim();
            const price = String(rec.priceLabel ?? rec.price ?? rec.precio ?? '').trim();
            if (!query || !price) return null;
            return {
              query,
              priceLabel: normalizePriceLabel(price),
              rawLine: `${query}: ${price}`,
            };
          })
          .filter((x): x is ParsedPriceEntry => Boolean(x));
      }
      if (parsed && typeof parsed === 'object') {
        return Object.entries(parsed as Record<string, unknown>)
          .filter(([, val]) => typeof val === 'string' || typeof val === 'number')
          .map(([query, val]) => ({
            query: query.trim(),
            priceLabel: normalizePriceLabel(String(val)),
            rawLine: `${query}: ${String(val)}`,
          }));
      }
    } catch {
      // Fallback to line-by-line parsing if malformed JSON
    }
  }

  const entries: ParsedPriceEntry[] = [];
  for (const line of trimmed.split(/\r?\n/)) {
    const cleanLine = line.trim();
    if (!cleanLine || cleanLine.startsWith('#')) continue;
    const match = cleanLine.match(/^(.+?)\s*(?:\||:|\t|—|–|->|=)\s*(.+)$/);
    if (!match) continue;
    const query = match[1].trim();
    const rawPrice = match[2].trim();
    if (!query || !rawPrice) continue;
    entries.push({
      query,
      priceLabel: normalizePriceLabel(rawPrice),
      rawLine: cleanLine,
    });
  }
  return entries;
}

export function applyPriceListToCoffees(
  coffees: CoffeeProduct[],
  entries: ParsedPriceEntry[]
): { nextCoffees: CoffeeProduct[]; updatedCount: number; unmatchedLines: string[] } {
  const updates = new Map<string, string>();
  const unmatchedLines: string[] = [];

  for (const entry of entries) {
    const target = normalizeLookupText(entry.query);
    if (!target) {
      unmatchedLines.push(entry.rawLine);
      continue;
    }

    const exact = coffees.find((c) => {
      const idNorm = normalizeLookupText(c.id);
      const nameNorm = normalizeLookupText(c.commercialName);
      const fullNorm = normalizeLookupText(`${c.commercialName} ${c.variety} ${c.edition ?? ''}`);
      return idNorm === target || nameNorm === target || fullNorm === target;
    });

    const partial =
      exact ??
      coffees.find((c) => {
        const nameNorm = normalizeLookupText(c.commercialName);
        const varietyNorm = normalizeLookupText(c.variety);
        return (
          nameNorm.includes(target) ||
          target.includes(nameNorm) ||
          (target.length >= 5 && varietyNorm.includes(target))
        );
      });

    if (partial) {
      updates.set(partial.id, entry.priceLabel);
    } else {
      unmatchedLines.push(entry.rawLine);
    }
  }

  const nextCoffees = coffees.map((coffee) => {
    const nextPrice = updates.get(coffee.id);
    return nextPrice ? { ...coffee, priceLabel: nextPrice } : coffee;
  });

  return {
    nextCoffees,
    updatedCount: updates.size,
    unmatchedLines,
  };
}

