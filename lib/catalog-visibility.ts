import type { CoffeeProduct } from './types';

/**
 * Cafés fuera de venta que siguen existiendo en el catálogo.
 *
 * El apagado vive en la base (`gratitud.products.status = 'archived'`) para que
 * el panel pueda volver a encenderlos. Esta lista solo cubre el respaldo
 * estático que usa el sitio cuando la base no responde, para que un producto
 * retirado no reaparezca por un fallo de conexión.
 */
export const RETIRED_COFFEE_IDS = ['pentacle-ombligon-decaf'] as const;

const RETIRED = new Set<string>(RETIRED_COFFEE_IDS);

export function isRetiredCoffee(id: string): boolean {
  return RETIRED.has(id);
}

export function publicFallbackCoffees(coffees: CoffeeProduct[]): CoffeeProduct[] {
  return coffees.filter(coffee => !isRetiredCoffee(coffee.id));
}
