import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { assistantIdentity } from './assistant-identity';
import { buildConciergeSystemPrompt } from './chatbot-knowledge';

test('Assistant names match their brands in the welcome and model instructions', () => {
  for (const [brand, name] of [['gratitud', 'Gracia'], ['almas', 'Alma']] as const) {
    const identity = assistantIdentity(brand);
    assert.equal(identity.name, name);
    assert.ok(identity.welcome.startsWith(`Hola, soy ${name}.`));
    assert.ok(buildConciergeSystemPrompt(brand).startsWith(`Eres ${name},`));
  }
});

test('Coffee product gallery does not render the cropped branch decoration', () => {
  const source = readFileSync('components/gratitud/CoffeePdpView.tsx', 'utf8');
  assert.doesNotMatch(source, /name="coffeeBranch"/);
  assert.ok(source.includes('<StudioBagMockup'));
});
