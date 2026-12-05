import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

export type Provider = 'groq' | 'gemini';
export type Brand = 'gratitud' | 'almas';
export type Settings = {
  brand: Brand; enabled: boolean; provider: Provider; model: string; anonymous_retention_days: number;
};
type Sealed = { ciphertext: string; iv: string; tag: string };
function encryptionKey(secret: string | undefined) {
  if (!secret || !/^[a-f0-9]{64}$/i.test(secret)) throw new Error('encryption_setup_required');
  return Buffer.from(secret, 'hex');
}
export function encryptionReady() {
  return /^[a-f0-9]{64}$/i.test(process.env.AI_KEY_ENCRYPTION_SECRET ?? '');
}
export function encryptKey(value: string, provider: Provider, secret = process.env.AI_KEY_ENCRYPTION_SECRET): Sealed {
  const key = encryptionKey(secret);
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(`assistant-key:${provider}:v1`));
  const ciphertext = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
  return { ciphertext: ciphertext.toString('base64'), iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64') };
}
export function decryptKey(value: Sealed, provider: Provider, secret = process.env.AI_KEY_ENCRYPTION_SECRET) {
  const decipher = createDecipheriv('aes-256-gcm', encryptionKey(secret), Buffer.from(value.iv, 'base64'));
  decipher.setAAD(Buffer.from(`assistant-key:${provider}:v1`));
  decipher.setAuthTag(Buffer.from(value.tag, 'base64'));
  return Buffer.concat([decipher.update(Buffer.from(value.ciphertext, 'base64')), decipher.final()]).toString('utf8');
}
export function parseSettings(raw: unknown): Settings {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('invalid_input');
  const value = raw as Record<string, unknown>;
  if (Object.keys(value).some(k => !['brand', 'enabled', 'provider', 'model', 'anonymous_retention_days'].includes(k)) ||
    !['gratitud', 'almas'].includes(String(value.brand)) || typeof value.enabled !== 'boolean' ||
    !['groq', 'gemini'].includes(String(value.provider)) || typeof value.model !== 'string' ||
    (value.model !== '' && !/^[a-zA-Z0-9._/-]{1,120}$/.test(value.model)) ||
    !Number.isInteger(value.anonymous_retention_days) ||
    Number(value.anonymous_retention_days) < 0 || Number(value.anonymous_retention_days) > 365) throw new Error('invalid_input');
  return value as Settings;
}
export function modelIds(provider: Provider, data: unknown): string[] {
  const value = data as { models?: { name: string; supportedGenerationMethods?: string[] }[]; data?: { id: string; active?: boolean; context_window?: number }[] };
  return provider === 'gemini'
    ? (value.models ?? []).filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => m.name.replace(/^models\//, ''))
    : (value.data ?? []).filter(m => m.active !== false && (m.context_window ?? 0) > 0 && !/whisper|tts|guard/i.test(m.id)).map(m => m.id);
}
export async function requestProvider(provider: Provider, key: string, path: string, body?: unknown, transport: typeof fetch = fetch) {
  try {
    const base = provider === 'groq' ? 'https://api.groq.com/openai/v1/' : 'https://generativelanguage.googleapis.com/v1beta/';
    const response = await transport(base + path, {
      method: body ? 'POST' : 'GET', cache: 'no-store', signal: AbortSignal.timeout(18000),
      headers: { 'Content-Type': 'application/json', ...(provider === 'groq'
        ? { Authorization: `Bearer ${key}` } : { 'x-goog-api-key': key }) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!response.ok) throw new Error('provider_unavailable');
    return await response.json() as Record<string, unknown>;
  } catch {
    // Do not propagate provider bodies, request headers, URLs or credentials.
    throw new Error('provider_unavailable');
  }
}
export async function discoverModels(provider: Provider, key: string) {
  const ids: string[] = [];
  let token = '';
  for (let page = 0; page < 5; page++) {
    const data = await requestProvider(provider, key, provider === 'gemini'
      ? `models?pageSize=100${token ? `&pageToken=${encodeURIComponent(token)}` : ''}` : 'models');
    ids.push(...modelIds(provider, data));
    token = typeof data.nextPageToken === 'string' ? data.nextPageToken : '';
    if (provider === 'groq' || !token) break;
  }
  return [...new Set(ids)].sort();
}
export async function generateReply(provider: Provider, key: string, model: string, system: string, messages: { role: 'user' | 'model'; text: string }[]) {
  const data = provider === 'groq'
    ? await requestProvider(provider, key, 'chat/completions', {
      model, max_tokens: 700, temperature: 0.3,
      messages: [{ role: 'system', content: system }, ...messages.map(m => ({ role: m.role === 'model' ? 'assistant' : 'user', content: m.text }))],
    })
    : await requestProvider(provider, key, `models/${encodeURIComponent(model)}:generateContent`, {
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
      generationConfig: { maxOutputTokens: 1000, temperature: 0.3 },
    });
  const result = data as { choices?: { message?: { content?: string } }[]; candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const text = provider === 'groq' ? result.choices?.[0]?.message?.content :
    result.candidates?.[0]?.content?.parts?.map(p => p.text ?? '').join('');
  if (!text?.trim()) throw new Error('provider_unavailable');
  return text.trim().slice(0, 6000);
}
