import { database } from './db';
import { decryptKey, discoverModels, encryptKey, encryptionReady, type Brand, type Provider, type Settings } from './assistant-core';

export async function assistantStatus() {
  const pool = database();
  const [settings, keys] = await Promise.all([
    pool.query<Settings>('select brand, enabled, provider, coalesce(model, \'\') as model, anonymous_retention_days from shared.assistant_settings order by brand'),
    pool.query<{ provider: Provider }>('select provider from shared.assistant_keys'),
  ]);
  return { settings: settings.rows, keys: { groq: keys.rows.some(k => k.provider === 'groq'),
    gemini: keys.rows.some(k => k.provider === 'gemini') }, encryptionReady: encryptionReady(), memoryStorageActive: false };
}
export async function assistantKey(provider: Provider) {
  if (!encryptionReady()) throw new Error('encryption_setup_required');
  const { rows } = await database().query('select ciphertext, iv, tag from shared.assistant_keys where provider=$1', [provider]);
  if (!rows[0]) throw new Error('key_not_configured');
  return decryptKey(rows[0], provider);
}
export async function saveAssistantKey(provider: Provider, key: string, actor: string) {
  const sealed = encryptKey(key, provider);
  // The cipher is persisted, never the original value or a display hint.
  await database().query(`insert into shared.assistant_keys (provider,ciphertext,iv,tag,hint,updated_by)
    values ($1,$2,$3,$4,'',$5) on conflict(provider) do update set
    ciphertext=excluded.ciphertext,iv=excluded.iv,tag=excluded.tag,hint='',updated_by=excluded.updated_by,updated_at=now()`,
  [provider, sealed.ciphertext, sealed.iv, sealed.tag, actor]);
}
export async function saveAssistantSettings(settings: Settings) {
  if (settings.enabled) {
    if (!settings.model) throw new Error('model_required');
    const models = await discoverModels(settings.provider, await assistantKey(settings.provider));
    if (!models.includes(settings.model)) throw new Error('model_not_available');
  }
  await database().query(`update shared.assistant_settings set enabled=$2, provider=$3,
    model=$4, anonymous_retention_days=$5,updated_at=now() where brand=$1`,
  [settings.brand, settings.enabled, settings.provider, settings.model, settings.anonymous_retention_days]);
}
export async function assistantConfiguration(brand: Brand) {
  const { rows } = await database().query<Settings>(`select brand, enabled, provider, model,
    anonymous_retention_days from shared.assistant_settings where brand=$1`, [brand]);
  if (!rows[0]?.enabled || !rows[0].model) throw new Error('assistant_not_configured');
  return rows[0];
}
