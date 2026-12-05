import test from 'node:test';
import assert from 'node:assert/strict';
import { encryptKey, decryptKey, parseSettings, modelIds, requestProvider } from './assistant-core';

test('keys require encryption setup and are authenticated with provider identity', () => {
  assert.throws(() => encryptKey('private-test-key', 'groq', undefined), /setup/);
  const secret = 'a'.repeat(64);
  const stored = encryptKey('private-test-key', 'groq', secret);
  assert.equal(decryptKey(stored, 'groq', secret), 'private-test-key');
  assert.throws(() => decryptKey(stored, 'gemini', secret));
  assert.ok(!JSON.stringify(stored).includes('private-test-key'));
});

test('settings validate bounded retention and forbid credential injection', () => {
  assert.throws(() => parseSettings({ brand: 'gratitud', anonymous_retention_days: 366 }));
  assert.throws(() => parseSettings({ brand: 'gratitud', apiKey: 'accidental' }));
  assert.deepEqual(parseSettings({ brand: 'almas', enabled: false, provider: 'groq',
    model: '', anonymous_retention_days: 0 }), {
    brand: 'almas', enabled: false, provider: 'groq', model: '', anonymous_retention_days: 0,
  });
});

test('provider model discovery excludes models without text generation', () => {
  assert.deepEqual(modelIds('gemini', { models: [
    { name: 'models/text-live', supportedGenerationMethods: ['generateContent'] },
    { name: 'models/embed', supportedGenerationMethods: ['embedContent'] },
  ] }), ['text-live']);
  assert.deepEqual(modelIds('groq', { data: [{ id: 'audio', active: true }, { id: 'text-live', active: true, context_window: 8192 }] }), ['text-live']);
});

test('provider uses header authentication, bounded timeout and never surfaces error bodies', async () => {
  let seen = '';
  const result = await requestProvider('gemini', 'test-private-key', 'models', undefined, async (url, init) => {
    seen = String(url);
    assert.equal(new Headers(init?.headers).get('x-goog-api-key'), 'test-private-key');
    assert.ok(init?.signal);
    return new Response(JSON.stringify({ models: [] }));
  });
  assert.deepEqual(result, { models: [] });
  assert.ok(!seen.includes('test-private-key'));
  await assert.rejects(requestProvider('groq', 'test-private-key', 'models', undefined,
    async () => new Response('test-private-key', { status: 401 })), /^Error: provider_unavailable$/);
});
