import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

test('The visual manifest tracks generated editorial engravings and photo classification', async () => {
  assert.ok(existsSync('lib/visual-assets.ts'), 'A typed visual asset manifest is required');
  const { VISUAL_ARTWORK, VISUAL_PHOTOS } = await import('./visual-assets');
  assert.equal(VISUAL_ARTWORK.solarCoffee.status, 'generated-editorial');
  assert.equal(VISUAL_ARTWORK.lunarMountains.status, 'generated-editorial');
  assert.equal(VISUAL_ARTWORK.almasSanacion.status, 'generated-editorial');
  assert.equal(VISUAL_ARTWORK.podcast.status, 'generated-editorial');
  for (const art of Object.values(VISUAL_ARTWORK)) {
    assert.ok(art.prompt.endsWith('.md'));
    if (art.src) assert.ok(existsSync(join('public', art.src)));
  }
  assert.equal(VISUAL_PHOTOS.venue.kind, 'real');
  assert.equal(VISUAL_PHOTOS.pour.kind, 'conceptual');
  assert.equal(VISUAL_PHOTOS.kit.kind, 'conceptual');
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
