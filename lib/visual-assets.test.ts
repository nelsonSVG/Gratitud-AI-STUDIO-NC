import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

test('The visual manifest distinguishes shipped originals, extracts and generated artwork', async () => {
  assert.ok(existsSync('lib/visual-assets.ts'), 'A typed visual asset manifest is required');
  const { VISUAL_ARTWORK, VISUAL_PHOTOS } = await import('./visual-assets');
  assert.equal(VISUAL_ARTWORK.solarCoffee.status, 'extracted-reference');
  assert.equal(VISUAL_ARTWORK.lunarMountains.status, 'extracted-reference');
  assert.equal(VISUAL_ARTWORK.almasSanacion.status, 'original-lineart');
  assert.equal(VISUAL_ARTWORK.podcast.status, 'generated-editorial');
  for (const art of Object.values(VISUAL_ARTWORK)) {
    assert.ok(art.prompt.endsWith('.md'));
    if (art.src) assert.ok(existsSync(join('public', art.src)), `Missing artwork: ${art.src}`);
  }
  assert.equal(VISUAL_PHOTOS.venue.kind, 'real');
  assert.equal(VISUAL_PHOTOS.pour.kind, 'conceptual');
  assert.equal(VISUAL_PHOTOS.kit.kind, 'conceptual');
});

test('Every local asset URL in the shared registry resolves to a shipped file', async () => {
  const { ASSETS } = await import('./links');
  for (const group of Object.values(ASSETS)) {
    for (const src of Object.values(group)) {
      assert.ok(existsSync(join('public', src)), `Missing registered asset: ${src}`);
    }
  }
});

test('Complete design references stay out of the public asset tree', () => {
  for (const file of [
    'Cartel_vivo__cafe__y_gratitud_153187a5.png',
    'Gratitud_Coffee__atlas_de_si_mbolos_12fa5a08.png',
    'Gratitud_Coffee__cafe___luz_y_sombra_a9b7d1c8.png',
    'Ritual_abierto_en_Gratitud_Coffee_d455558c.png',
  ]) {
    assert.equal(existsSync(join('public/assets/aistudio', file)), false, file);
    assert.ok(existsSync(join('internal/design/references/upstream', file)), file);
  }
});

test('Packaging sources remain byte-identical to the approved baseline', () => {
  const file = 'internal/design/packaging-baseline.json';
  assert.ok(existsSync(file), 'The packaging baseline must be recorded before editing');
  const baseline = JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>;
  assert.ok(Object.keys(baseline).length >= 6);
  for (const [source, expected] of Object.entries(baseline)) {
    assert.equal(createHash('sha256').update(readFileSync(source)).digest('hex'), expected, source);
  }
});
