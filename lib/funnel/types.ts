import type { BagFinish, LabelConfig } from '@/lib/types';

/** Café disponible para el funnel, con lo necesario para pintar su bolsa. */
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
