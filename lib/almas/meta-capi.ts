// Suspensión temporal: no se transmiten eventos a Meta.
export const META_PIXEL_ID = '2192040231348626';

export type PurchaseEventInput = {
  eventId: string;
  valueCOP: number;
  email: string;
  fullName?: string;
};

export type CapiResult = {sent: false; reason: 'suspended'};

export async function sendPurchaseEvent(_input: PurchaseEventInput): Promise<CapiResult> {
  return {sent: false, reason: 'suspended'};
}
