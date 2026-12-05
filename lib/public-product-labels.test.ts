import assert from 'node:assert/strict';
import test from 'node:test';
import Module, { createRequire } from 'node:module';
import type { Pool } from 'pg';
import { INITIAL_COFFEES } from './data/coffees';
import { labelConfigFromCoffee } from './label-svg';

// Next aliases this marker at build time. Resolve only that marker to Next's
// empty server implementation for these Node-only unit tests.
const hooks = Reflect.get(Module, 'registerHooks')({
  resolve(specifier: string, context: unknown, nextResolve: (specifier: string, context: unknown) => unknown) {
    return nextResolve(specifier === 'server-only' ? 'next/dist/compiled/server-only/empty.js' : specifier, context);
  },
});
const { projectPublicProductLabel, listPublicProductLabels } = createRequire(__filename)('./public-product-labels') as typeof import('./public-product-labels');
hooks.deregister();

const coffee = INITIAL_COFFEES[0];
const defaults = labelConfigFromCoffee(coffee);

test('projects persisted design fields but never private, unknown or forged identity fields', () => {
  const label = projectPublicProductLabel(coffee, 'blend', {
    id: 'private-row-id', linkedCoffeeId: 'another-coffee',
    commercialReference: 'RITUAL', notes: 'Cacao', designMode: 'canvas',
    align: 'center', titleScale: 1.1, accentColor: '#FF6100',
    visibleSections: { notes: false, farm: 'private', nested: { secret: 'private' } },
    farm: 'private', producer: 'private', arbitrary: { data: 'private' },
    customArtworkName: 'private filename',
  });
  assert.equal(label.id, `label-${coffee.id}`);
  assert.equal(label.linkedCoffeeId, coffee.id);
  assert.equal(label.templateStyle, 'blend');
  assert.equal(label.commercialReference, 'RITUAL');
  assert.equal(label.designMode, 'canvas');
  assert.equal(label.titleScale, 1.1);
  assert.equal(label.accentColor, '#FF6100');
  assert.equal(label.visibleSections?.notes, false);
  assert.equal(label.visibleSections?.weight, true);
  assert.doesNotMatch(JSON.stringify(label), /private|another-coffee|arbitrary|nested|farm/);
});

test('missing, malformed, restricted or overflowing configs fall back per coffee', () => {
  for (const config of [
    null, [], 'bad', { notes: { secret: 'private' } }, { widthMm: 0 },
    { titleScale: Number.NaN }, { titleScale: Infinity }, { logoScale: 200 },
    { showStars: 'true' }, { align: 'justify' }, { language: 'fr' },
    { accentColor: 'url(https://example.com/private)' },
    { notes: 'FARM: private' }, { weight: 'CREATOR private' },
    { customBadgeText: 'supplier: private' },
    { commercialReference: 'word '.repeat(200) },
    { visibleSections: { notes: 'false' } },
  ]) {
    assert.deepEqual(projectPublicProductLabel(coffee, coffee.templateStyle, config), defaults);
  }
  assert.deepEqual(projectPublicProductLabel(coffee, 'invalid', {}), defaults);
});

test('safe raster custom artwork is published without internal filenames', () => {
  const label = projectPublicProductLabel(coffee, coffee.templateStyle, {
    designMode: 'custom_image',
    customArtworkDataUrl: 'data:image/png;base64,iVBORw0KGgo=',
    customArtworkName: 'internal-canva-export.png',
    customArtworkFit: 'contain',
  });
  assert.equal(label.designMode, 'custom_image');
  assert.equal(label.customArtworkDataUrl, 'data:image/png;base64,iVBORw0KGgo=');
  assert.equal(label.customArtworkFit, 'contain');
  assert.equal(label.customArtworkName, undefined);
  assert.doesNotMatch(JSON.stringify(label), /internal-canva/);
});

test('unsafe or oversized custom artwork falls back safely', () => {
  for (const config of [
    { designMode: 'custom_image', customArtworkDataUrl: 'data:image/svg+xml;base64,PRIVATE' },
    { designMode: 'custom_image', customArtworkDataUrl: 'https://example.com/private.png' },
    { designMode: 'custom_image', customArtworkDataUrl: 'data:text/html;base64,PRIVATE' },
    { designMode: 'custom_image', customArtworkDataUrl: `data:image/png;base64,${'A'.repeat(2_100_000)}` },
    { designMode: 'custom_image' },
  ]) {
    assert.deepEqual(projectPublicProductLabel(coffee, coffee.templateStyle, config), defaults);
  }
});

test('server read scopes labels to published coffee slugs and returns only projected configs', async () => {
  const second = INITIAL_COFFEES[1];
  let calls = 0;
  const pool = {
    async query(sql: string, values: unknown[]) {
      calls++;
      assert.match(sql, /p\.status = 'published'/);
      assert.match(sql, /p\.type = 'coffee'/);
      assert.match(sql, /p\.slug = any\(\$1::text\[\]\)/);
      assert.match(sql, /l\.product_id = p\.id/);
      assert.doesNotMatch(sql, /p\.\*|legacy_coffee|coffee_metadata|audit_log/);
      assert.deepEqual(values, [[coffee.id, second.id]]);
      return { rows: [
        { slug: coffee.id, template_style: coffee.templateStyle, config: { commercialReference: 'RITUAL', secret: 'private' } },
        { slug: 'unrequested', template_style: 'editorial', config: { commercialReference: 'HIDDEN' } },
      ] };
    },
  } as unknown as Pick<Pool, 'query'>;
  const labels = await listPublicProductLabels([coffee, second], pool);
  assert.equal(calls, 1);
  assert.deepEqual(Object.keys(labels).sort(), [coffee.id, second.id].sort());
  assert.equal(labels[coffee.id].commercialReference, 'RITUAL');
  assert.deepEqual(labels[second.id], labelConfigFromCoffee(second));
  assert.doesNotMatch(JSON.stringify(labels), /private|secret|HIDDEN/);
});

test('empty catalogs do not connect and failed reads never hide infrastructure errors', async () => {
  const pool = { async query() { throw new Error('database unavailable'); } } as unknown as Pick<Pool, 'query'>;
  assert.deepEqual(await listPublicProductLabels([], pool), {});
  await assert.rejects(listPublicProductLabels([coffee], pool), /database unavailable/);
});
