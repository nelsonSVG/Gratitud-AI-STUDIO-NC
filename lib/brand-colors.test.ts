import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? sources(path) : /\.(tsx?|css)$/.test(path) ? [path] : [];
  });
}

test('UI rejects retired orange shades outside protected packaging rendering', () => {
  for (const root of ['app', 'components']) {
    for (const file of sources(root)) {
      if (file.endsWith('LabelHtmlArtboard.tsx') || file.includes('/magia/') || file.startsWith('app/sites/almas/')) continue;
      assert.doesNotMatch(readFileSync(file, 'utf8'),
        /#(?:C24600|A63A00|A63B00|8F3300|9A3700|FF8A42|FFB98C|FFD1B3|5E451D)\b/i, file);
    }
  }
});

test('Almas secondary buttons use their own gold hover primitive', () => {
  for (const file of sources('components/almas')) {
    if (file.includes('/magia/')) continue;
    assert.doesNotMatch(readFileSync(file, 'utf8'), /\boryzo-ghost-btn(?!-dark)\b/, file);
  }
  const css = readFileSync('app/globals.css', 'utf8');
  assert.match(css, /\.almas-ghost-btn:hover\s*\{[^}]*var\(--almas-gold\)/);
  assert.match(css, /\.almas-pill-cta:hover\s*\{[^}]*var\(--almas-gold\)/);
});
