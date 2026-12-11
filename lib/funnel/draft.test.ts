import assert from 'node:assert/strict';
import test from 'node:test';
import {
  KIT_DRAFT_KEY,
  KIT_DRAFT_SCHEMA,
  KIT_DRAFT_TTL_MS,
  clearDraft,
  draftHasContent,
  loadDraft,
  readDraft,
  saveDraft,
  serializeDraft,
  type DraftStorage,
  type KitDraft,
} from './draft';

const NOW = new Date('2026-12-10T15:00:00Z').getTime();

function makeDraft(overrides: Partial<KitDraft> = {}): KitDraft {
  return {
    schema: KIT_DRAFT_SCHEMA,
    updatedAt: NOW,
    step: 1,
    selection: {
      quantity: 2,
      coffeeSlug: 'golden-blend',
      extras: [{ slug: 'samsara-ombligon', name: 'Samsara', quantity: 1, grind: 'espresso' }],
      upsellSlug: 'competencia-geisha',
      upsellQuantity: 2,
      upsellGrind: 'grano',
    },
    grind: 'espresso',
    fulfillment: 'shipping',
    city: 'Bogotá',
    address: 'Cra. 82 #23D-23',
    note: 'Dejar en portería',
    customerName: 'Nelson',
    customerPhone: '3001234567',
    customerEmail: 'nelson@example.com',
    suggestionSeed: 42,
    clientToken: '123e4567-e89b-12d3-a456-426614174000',
    ...overrides,
  };
}

function fakeStorage(initial: Record<string, string> = {}): DraftStorage & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: key => (key in data ? data[key] : null),
    setItem: (key, value) => { data[key] = value; },
    removeItem: key => { delete data[key]; },
  };
}

test('un borrador completo se recupera igual', () => {
  const draft = makeDraft();
  const read = readDraft(serializeDraft(draft), NOW);
  assert.ok(read);
  assert.equal(read.step, 1);
  assert.equal(read.selection.quantity, 2);
  assert.equal(read.selection.extras[0].grind, 'espresso');
  assert.equal(read.selection.upsellQuantity, 2);
  assert.equal(read.customerName, 'Nelson');
  assert.equal(read.clientToken, draft.clientToken);
});

test('un borrador vencido se descarta', () => {
  const draft = makeDraft({ updatedAt: NOW - KIT_DRAFT_TTL_MS - 1000 });
  assert.equal(readDraft(serializeDraft(draft), NOW), null);
});

test('un borrador con otra versión se descarta', () => {
  const draft = { ...makeDraft(), schema: 2 };
  assert.equal(readDraft(JSON.stringify(draft), NOW), null);
});

test('un borrador corrupto no rompe nada', () => {
  assert.equal(readDraft('{no es json', NOW), null);
  assert.equal(readDraft('null', NOW), null);
  assert.equal(readDraft('', NOW), null);
});

test('los textos largos se recortan y la molienda inválida se corrige', () => {
  const draft = {
    ...makeDraft(),
    grind: 'licuado',
    note: 'x'.repeat(5000),
    customerEmail: 'y'.repeat(400),
  };
  const read = readDraft(JSON.stringify(draft), NOW);
  assert.ok(read);
  assert.equal(read.grind, 'grano');
  assert.equal(read.note.length, 500);
  assert.equal(read.customerEmail.length, 160);
});

test('un token inválido se deja vacío para generar uno nuevo', () => {
  const draft = { ...makeDraft(), clientToken: 'no vale' };
  const read = readDraft(JSON.stringify(draft), NOW);
  assert.ok(read);
  assert.equal(read.clientToken, '');
});

test('un borrador sin elecciones ni datos no se considera contenido', () => {
  const empty = makeDraft({
    step: 0,
    selection: { quantity: 1, coffeeSlug: 'ancestros-blend', extras: [], upsellSlug: null },
    city: '',
    address: '',
    note: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
  });
  assert.equal(draftHasContent(empty, 'ancestros-blend'), false);

  const withExtra = {
    ...empty,
    selection: { ...empty.selection, extras: [{ slug: 'golden-blend', name: 'Golden', quantity: 1 }] },
  };
  assert.equal(draftHasContent(withExtra, 'ancestros-blend'), true);

  assert.equal(draftHasContent({ ...empty, customerName: 'Nelson' }, 'ancestros-blend'), true);
  assert.equal(draftHasContent({ ...empty, step: 2 }, 'ancestros-blend'), true);
});

test('guardar, cargar y borrar usan la misma clave', () => {
  const storage = fakeStorage();
  assert.equal(saveDraft(storage, makeDraft()), true);
  assert.ok(KIT_DRAFT_KEY in storage.data);
  assert.equal(loadDraft(storage, NOW)?.step, 1);

  clearDraft(storage);
  assert.equal(loadDraft(storage, NOW), null);
});

test('un almacenamiento roto no lanza errores', () => {
  const broken: DraftStorage = {
    getItem: () => { throw new Error('sin acceso'); },
    setItem: () => { throw new Error('sin espacio'); },
    removeItem: () => { throw new Error('sin acceso'); },
  };
  assert.equal(loadDraft(broken, NOW), null);
  assert.equal(saveDraft(broken, makeDraft()), false);
  assert.doesNotThrow(() => clearDraft(broken));
});
