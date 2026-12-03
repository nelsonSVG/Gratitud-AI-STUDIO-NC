import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

test('arcano tracking call sites do not pass the personal result', () => {
  const experience = readFileSync(join(process.cwd(), 'components/almas/magia/ArcanoExperience.tsx'), 'utf8');
  const lead = readFileSync(join(process.cwd(), 'components/almas/magia/LeadOptInDialog.tsx'), 'utf8');
  assert.doesNotMatch(experience, /trackEvent\([^;\n]*(?:result\.arcano|arcanoName)/);
  assert.doesNotMatch(lead, /trackEvent\([^;\n]*(?:arcanoName|\barcano\s*:)/);
});
