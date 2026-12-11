import { CLIENT_TOKEN_PATTERN, isGrindId, type GrindId, type KitSelection } from './kit-offer';

export { CLIENT_TOKEN_PATTERN };

/**
 * Borrador del checkout en el navegador.
 *
 * El visitante puede recargar, cerrar la pestaña o quedarse sin internet sin
 * perder el pedido. Se guarda solo en este dispositivo, vence a los 7 días y
 * se borra al confirmar. El token del cliente viaja en el borrador para que el
 * servidor no cree dos pedidos si la respuesta se pierde.
 */

export const KIT_DRAFT_KEY = 'gratitud.kit-navidad.borrador.v1';
export const KIT_DRAFT_SCHEMA = 1;
export const KIT_DRAFT_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export type KitDraft = {
  schema: number;
  updatedAt: number;
  step: 0 | 1 | 2;
  selection: KitSelection;
  grind: GrindId;
  fulfillment: 'shipping' | 'pickup';
  city: string;
  address: string;
  note: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  suggestionSeed: number;
  clientToken: string;
};

export type DraftStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
};

const MAX_TEXT = 500;
const MAX_ADDRESS = 240;
const MAX_EMAIL = 160;
const MAX_PHONE = 40;

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

function token(value: unknown): string {
  return typeof value === 'string' && CLIENT_TOKEN_PATTERN.test(value) ? value : '';
}

function readSelection(value: unknown): KitSelection | null {
  if (!value || typeof value !== 'object') return null;
  const input = value as Record<string, unknown>;
  const quantity = Number(input.quantity);
  if (!Number.isFinite(quantity)) return null;

  const extras = Array.isArray(input.extras)
    ? input.extras.slice(0, 24).flatMap(entry => {
      if (!entry || typeof entry !== 'object') return [];
      const item = entry as Record<string, unknown>;
      const slug = typeof item.slug === 'string' ? item.slug.slice(0, 120) : '';
      const extraQuantity = Number(item.quantity);
      if (!slug || !Number.isFinite(extraQuantity)) return [];
      const grind: GrindId | undefined = isGrindId(item.grind) ? item.grind : undefined;
      return [{ slug, name: slug, quantity: extraQuantity, ...(grind ? { grind } : {}) }];
    })
    : [];

  const upsellQuantity = Number(input.upsellQuantity);

  return {
    quantity,
    coffeeSlug: typeof input.coffeeSlug === 'string' ? input.coffeeSlug.slice(0, 120) : null,
    extras,
    upsellSlug: typeof input.upsellSlug === 'string' && input.upsellSlug ? input.upsellSlug.slice(0, 120) : null,
    ...(Number.isFinite(upsellQuantity) ? { upsellQuantity } : {}),
    ...(isGrindId(input.upsellGrind) ? { upsellGrind: input.upsellGrind } : {}),
  };
}

export function createClientToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const random = Math.random().toString(36).slice(2, 12);
  return `kit-${Date.now().toString(36)}-${random}`;
}

/**
 * Lee y valida un borrador. Devuelve null si está vencido, corrupto o si el
 * esquema ya no coincide.
 */
export function readDraft(raw: string | null, now: number): KitDraft | null {
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!parsed || typeof parsed !== 'object') return null;
  const input = parsed as Record<string, unknown>;
  if (Number(input.schema) !== KIT_DRAFT_SCHEMA) return null;

  const updatedAt = Number(input.updatedAt);
  if (!Number.isFinite(updatedAt)) return null;
  if (now - updatedAt > KIT_DRAFT_TTL_MS) return null;
  if (updatedAt > now + 5 * 60 * 1000) return null;

  const selection = readSelection(input.selection);
  if (!selection) return null;

  const stepRaw = Number(input.step);
  const step: KitDraft['step'] = stepRaw === 2 ? 2 : stepRaw === 1 ? 1 : 0;
  const seed = Number(input.suggestionSeed);

  return {
    schema: KIT_DRAFT_SCHEMA,
    updatedAt,
    step,
    selection,
    grind: isGrindId(input.grind) ? input.grind : 'grano',
    fulfillment: input.fulfillment === 'pickup' ? 'pickup' : 'shipping',
    city: text(input.city, MAX_ADDRESS),
    address: text(input.address, MAX_ADDRESS),
    note: text(input.note, MAX_TEXT),
    customerName: text(input.customerName, MAX_TEXT),
    customerPhone: text(input.customerPhone, MAX_PHONE),
    customerEmail: text(input.customerEmail, MAX_EMAIL),
    suggestionSeed: Number.isFinite(seed) ? Math.abs(Math.round(seed)) % 997 : 0,
    clientToken: token(input.clientToken),
  };
}

export function loadDraft(storage: DraftStorage, now: number): KitDraft | null {
  try {
    return readDraft(storage.getItem(KIT_DRAFT_KEY), now);
  } catch {
    return null;
  }
}

export function serializeDraft(draft: KitDraft): string {
  return JSON.stringify(draft);
}

export function saveDraft(storage: DraftStorage, draft: KitDraft): boolean {
  try {
    storage.setItem(KIT_DRAFT_KEY, serializeDraft(draft));
    return true;
  } catch {
    return false;
  }
}

export function clearDraft(storage: DraftStorage): void {
  try {
    storage.removeItem(KIT_DRAFT_KEY);
  } catch {
    // Sin almacenamiento disponible: no hay nada que borrar.
  }
}

/** Un borrador sin elecciones ni datos no merece ocupar espacio ni un aviso. */
export function draftHasContent(draft: KitDraft, includedSlug: string): boolean {
  const { selection } = draft;
  return draft.step > 0
    || selection.quantity > 1
    || (selection.coffeeSlug !== includedSlug && Boolean(selection.coffeeSlug))
    || selection.extras.length > 0
    || Boolean(selection.upsellSlug)
    || Boolean(draft.city.trim())
    || Boolean(draft.address.trim())
    || Boolean(draft.note.trim())
    || Boolean(draft.customerName.trim())
    || Boolean(draft.customerPhone.trim())
    || Boolean(draft.customerEmail.trim());
}
