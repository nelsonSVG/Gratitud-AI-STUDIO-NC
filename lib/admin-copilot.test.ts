import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAdminCopilotPrompt, isAdminConversationId, parseCopilotMessage } from './admin-copilot';

test('copilot messages are bounded and non-empty', () => {
  assert.equal(parseCopilotMessage('  Hola  '), 'Hola');
  assert.throws(() => parseCopilotMessage(''));
  assert.throws(() => parseCopilotMessage('x'.repeat(4001)));
  assert.equal(isAdminConversationId('bff03f65-e34b-431b-9742-a456f023d000'), true);
  assert.equal(isAdminConversationId('../admin'), false);
});

test('internal prompt states limits and useful destinations without exposing secrets', () => {
  const prompt = buildAdminCopilotPrompt({ counts: { products: 19 } }, { username: 'felipe', role: 'owner' });
  assert.match(prompt, /Gracia, copiloto interno/);
  assert.match(prompt, /NO ejecutas cambios/);
  assert.match(prompt, /\/admin\/productos/);
  assert.match(prompt, /No reveles credenciales/);
  assert.doesNotMatch(prompt, /gsk_|api[_-]?key|password/i);
});
