import type { CoffeeProduct, MeditationKitProduct } from './types';

export type MeditationKitRuntime = {
  product: MeditationKitProduct;
  productId: string;
  stockUnits: number | null;
  priceCents: number | null;
  coffeeChoices: CoffeeProduct[];
  defaultCoffeeId: string | null;
};
