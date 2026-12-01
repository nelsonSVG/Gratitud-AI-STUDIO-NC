import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_COFFEES } from './data/coffees';
import { MEDITATION_KIT, SHARED_EVENTS, ALMAS_SERVICES, MAGIA_I_TRAINING } from './data/shared';
import {
  containsRestrictedSourceInfo,
  filterPublicCoffees,
  formatStockDisplay,
  groupDuplicateReviewCoffees,
  sanitizeCatalogForPublic,
} from './catalog-logic';
import { buildLabelSvg, labelConfigFromCoffee, validateLabelOverflow } from './label-svg';
import { ASSETS } from './links';

test('Catálogo base contiene exactamente los 18 cafés de Papayo Christmas.pdf', () => {
  assert.equal(INITIAL_COFFEES.length, 18);
  const pages = INITIAL_COFFEES.map((c) => c.internalSourceOnly?.pdfPage);
  assert.deepEqual(pages, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
});

test('Pentacle y Ombligón Decaf están marcados para revisión sin duplicar stock', () => {
  const groups = groupDuplicateReviewCoffees(INITIAL_COFFEES);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].length, 2);
  const ids = groups[0].map((c) => c.id).sort();
  assert.deepEqual(ids, ['ombligon-decaf', 'pentacle-ombligon-decaf']);
  assert.equal(groups[0][0].stockUnits, null);
  assert.equal(groups[0][1].stockUnits, null);
});

test('La sanitización pública elimina CREATOR, FARM y valores de productor/finca', () => {
  const publicCatalog = sanitizeCatalogForPublic(INITIAL_COFFEES);
  assert.equal(publicCatalog.length, 18);
  for (const item of publicCatalog) {
    assert.equal('internalSourceOnly' in item, false);
    const serialized = JSON.stringify(item);
    assert.equal(containsRestrictedSourceInfo(serialized), false);
  }
});

test('Inventario desconocido se muestra como Pendiente de registrar y nunca como cero confirmado', () => {
  assert.equal(formatStockDisplay(null), 'Pendiente de registrar');
  assert.equal(formatStockDisplay(undefined), 'Pendiente de registrar');
  assert.equal(formatStockDisplay(0), '0 unidades (agotado confirmado)');
  assert.equal(formatStockDisplay(12), '12 unidades');
});

test('SVG de etiqueta respeta dimensiones configurables, acentos y excluye footer/proveedor', () => {
  const sudan = INITIAL_COFFEES.find((c) => c.id === 'competencia-sudan-rume');
  assert.ok(sudan);
  const config = {
    ...labelConfigFromCoffee(sudan, 'es'),
    widthMm: 72,
    heightMm: 112,
  };
  const svg = buildLabelSvg(config);

  assert.match(svg, /width="72mm"/);
  assert.match(svg, /height="112mm"/);
  assert.match(svg, /viewBox="0 0 720 1120"/);
  assert.match(svg, /Sudán Rumé/);
  assert.match(svg, /té de rosas/);
  assert.equal(containsRestrictedSourceInfo(svg), false);
  assert.equal(svg.includes('Built by SVG'), false);
  assert.equal(svg.includes('All Rights Reserved'), false);
  assert.equal(svg.includes('<image'), false);
});

test('Validador detecta textos largos y desbordamiento vertical', () => {
  const base = labelConfigFromCoffee(INITIAL_COFFEES[0], 'es');
  const validResult = validateLabelOverflow(base);
  assert.equal(validResult.isValid, true);

  const overflowResult = validateLabelOverflow({
    ...base,
    widthMm: 45,
    heightMm: 65,
    notes:
      'Notas extensas de frutas tropicales, maracuyá, mango maduro, panela orgánica, cacao tostado, flores blancas, jazmín, bergamota, miel silvestre, frambuesa y especias dulces interminables.',
    process:
      'Natural Anaerobic · Double Fermentation · 72h Mossto Anaerobic · Thermalshock · Slow Sun Dried on Raised Beds',
  });
  assert.equal(overflowResult.isValid, false);
  assert.ok(overflowResult.issues.length > 0);
});

test('Validador bloquea intento de introducir CREATOR o FARM en una etiqueta', () => {
  const base = labelConfigFromCoffee(INITIAL_COFFEES[0], 'es');
  const blocked = validateLabelOverflow({
    ...base,
    notes: 'CREATOR Oswaldo Toro · Finca Los Cedros',
  });
  assert.equal(blocked.isValid, false);
  assert.ok(blocked.issues.some((i) => i.field === 'security'));
});

test('Editar una etiqueta no modifica el stock ni muta el producto fuente', () => {
  const source = INITIAL_COFFEES[0];
  const label = labelConfigFromCoffee(source, 'en');
  label.commercialReference = 'SAMSARA EDITADO';
  label.weight = '500g';
  assert.equal(source.commercialName, 'SAMSARA');
  assert.equal(source.presentation, '250g');
  assert.equal(source.stockUnits, null);
});

test('Fixtures compartidos: Meditation Kit, 7 servicios de Almas, Magia I y eventos coherentes', () => {
  assert.equal(MEDITATION_KIT.contents.length, 7);
  assert.equal(ALMAS_SERVICES.length, 7);
  assert.ok(ALMAS_SERVICES.every((s) => Boolean(s.motifId)));
  assert.equal(MAGIA_I_TRAINING.modulesCount, 8);
  assert.equal(MAGIA_I_TRAINING.moduleDetails?.length, 8);
  assert.equal(MAGIA_I_TRAINING.classMoments?.length, 4);
  assert.ok(SHARED_EVENTS.some((e) => e.id === 'ritual-solsticio-invierno' && e.organizerBrand === 'almas'));
  assert.ok(SHARED_EVENTS.some((e) => e.id === 'ancestral-brews-experience' && e.status === 'proximamente'));
  assert.ok(SHARED_EVENTS.every((e) => Boolean(e.imagePath) && Boolean(e.dateShortDay) && Boolean(e.dateShortMonth)));
  assert.equal(Object.values(ASSETS.generated).length, 11);
  const filtered = filterPublicCoffees(sanitizeCatalogForPublic(INITIAL_COFFEES), 'Christmas', 'christmas');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'papayo-christmas-edition');
});

