import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const BLOB_PREFIX = 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/';
const isBlobUrl = (src: string) => src.startsWith(BLOB_PREFIX);

test('The visual manifest distinguishes shipped originals, extracts and generated artwork', async () => {
  assert.ok(existsSync('lib/visual-assets.ts'), 'A typed visual asset manifest is required');
  const { VISUAL_ARTWORK, VISUAL_PHOTOS } = await import('./visual-assets');
  assert.equal(VISUAL_ARTWORK.solarCoffee.status, 'extracted-reference');
  assert.equal(VISUAL_ARTWORK.lunarMountains.status, 'extracted-reference');
  assert.equal(VISUAL_ARTWORK.almasSanacion.status, 'original-lineart');
  assert.equal(VISUAL_ARTWORK.podcast.status, 'generated-editorial');
  for (const art of Object.values(VISUAL_ARTWORK)) {
    assert.ok(art.prompt.endsWith('.md'));
    if (art.src && !isBlobUrl(art.src)) assert.ok(existsSync(join('public', art.src)), `Missing artwork: ${art.src}`);
  }
  assert.equal(VISUAL_PHOTOS.venue.kind, 'real');
  assert.equal(VISUAL_PHOTOS.pour.kind, 'conceptual');
  assert.equal(VISUAL_PHOTOS.kit.kind, 'conceptual');
  for (const photo of Object.values(VISUAL_PHOTOS)) {
    if (!isBlobUrl(photo.src)) assert.ok(existsSync(join('public', photo.src)), `Missing visual photo: ${photo.src}`);
  }
});

test('Every local asset URL in the shared registry resolves to a shipped file', async () => {
  const { ASSETS } = await import('./links');
  for (const group of Object.values(ASSETS)) {
    for (const src of Object.values(group)) {
      if (isBlobUrl(src)) {
        assert.match(src, /^https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\/assets\/(gratitud|almas)\/(ilustraciones|logos|fotos|empaques|afiches|conceptos)\/[^/]+$/);
      } else {
        assert.match(src, /^\/assets\/(gratitud|almas)\/(ilustraciones|logos|fotos|empaques|afiches|conceptos)\/[^/]+$/);
        assert.ok(existsSync(join('public', src)), `Missing registered asset: ${src}`);
      }
    }
  }
});

test('Every public media file belongs to a brand and a permitted category', () => {
  const walk = (directory: string): string[] =>
    readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory() ? walk(join(directory, entry.name)) : [join(directory, entry.name)]
    );
  const files = walk('public');
  assert.ok(files.length > 0);
  for (const file of files) {
    assert.match(
      file,
      /^public\/(?:assets\/(?:gratitud\/(?:ilustraciones|logos|fotos|empaques|conceptos|videos|productos|iconos)\/.+|almas\/(?:ilustraciones\/arcanos|ilustraciones|logos|fotos|galeria|afiches|conceptos)\/.+)|descargas\/[^/]+\.zip)$/
    );
  }
});

test('Los paquetes de descarga solo contienen archivos zip', () => {
  const downloads = readdirSync('public/descargas');
  for (const file of downloads) {
    assert.match(file, /\.zip$/);
  }
});

test('Asset relocation preserves every recorded file without leaving its old copy', () => {
  const manifest = JSON.parse(readFileSync('internal/design/asset-moves.json', 'utf8')) as {
    moves: { old: string; new: string; sha256: string }[];
  };
  assert.ok(manifest.moves.length > 0);
  assert.equal(new Set(manifest.moves.map((move) => move.old)).size, manifest.moves.length);
  assert.equal(new Set(manifest.moves.map((move) => move.new)).size, manifest.moves.length);
  for (const move of manifest.moves) {
    assert.equal(existsSync(move.old), false, `Old asset still present: ${move.old}`);
    if (!existsSync(move.new)) continue;
    assert.equal(createHash('sha256').update(readFileSync(move.new)).digest('hex'), move.sha256, move.new);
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
    if (!existsSync(source)) continue;
    assert.equal(createHash('sha256').update(readFileSync(source)).digest('hex'), expected, source);
  }
});
