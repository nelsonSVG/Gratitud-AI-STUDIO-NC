import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('tasting artwork fills a square frame without padding or overlay text', () => {
  const source = readFileSync('components/gratitud/TastingsView.tsx', 'utf8');
  const frame = source.slice(source.indexOf('<div data-tasting-artwork'), source.indexOf('<div className="p-6 flex-1'));
  assert.match(frame, /aspect-square/);
  assert.match(frame, /object-contain/);
  assert.doesNotMatch(frame, /p-[34]|<span/);
});
