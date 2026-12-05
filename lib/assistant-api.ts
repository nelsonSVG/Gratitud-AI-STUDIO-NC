import { encryptionReady, parseSettings, type Provider } from './assistant-core';

const buckets = new Map<string, { count: number; until: number }>();
/** Per-process protection, not a distributed quota. Never stores prompt or credential data. */
export function assistantRateLimit(id: string, max = 10, now = Date.now()) {
  if (buckets.size > 5000) for (const [key, b] of buckets) if (b.until <= now) buckets.delete(key);
  const previous = buckets.get(id);
  const bucket = previous && previous.until > now ? previous : { count: 0, until: now + 60000 };
  bucket.count++;
  buckets.set(id, bucket);
  return bucket.count <= max;
}
export async function assistantBody(request: Request) {
  if (!request.body) throw new Error('invalid_input');
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 20000) { await reader.cancel(); throw new Error('invalid_input'); }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
}
export function assistantSameOrigin(request: Request) {
  return request.headers.get('origin') === new URL(request.url).origin &&
    request.headers.get('sec-fetch-site') !== 'cross-site';
}
const json = (value: unknown, status = 200) => Response.json(value, {
  status, headers: { 'Cache-Control': 'no-store' },
});
type Deps = {
  session: () => Promise<{ role: string; username: string } | null>;
  status: () => Promise<unknown>;
  saveKey: (provider: Provider, key: string, actor: string) => Promise<void>;
  saveSettings: (settings: ReturnType<typeof parseSettings>) => Promise<void>;
  models: (provider: Provider) => Promise<string[]>;
};
export function createAssistantHandlers(deps: Deps) {
  return {
    async get() {
      const user = await deps.session();
      if (!user) return json({ error: 'No autorizado.' }, 401);
      if (!['owner', 'admin'].includes(user.role)) return json({ error: 'Sin permisos.' }, 403);
      try { return json(await deps.status()); }
      catch { return json({ error: 'Configuración pendiente. Revisa la migración de asistentes.' }, 503); }
    },
    async post(request: Request) {
      const user = await deps.session();
      if (!user) return json({ error: 'No autorizado.' }, 401);
      if (!['owner', 'admin'].includes(user.role)) return json({ error: 'Sin permisos.' }, 403);
      if (!assistantSameOrigin(request)) return json({ error: 'Origen no permitido.' }, 403);
      if (!assistantRateLimit(`admin:${user.username}`)) return json({ error: 'Espera un minuto.' }, 429);
      try {
        const input = await assistantBody(request);
        const { action, ...value } = input;
        if (action === 'settings') {
          await deps.saveSettings(parseSettings(value));
          return json({ ok: true });
        }
        if (user.role !== 'owner') return json({ error: 'Solo el propietario gestiona y prueba credenciales.' }, 403);
        if (!encryptionReady()) return json({ error: 'Configura AI_KEY_ENCRYPTION_SECRET mediante el procedimiento ciego.', setupRequired: true }, 503);
        if (!['groq', 'gemini'].includes(String(value.provider))) throw new Error('invalid_input');
        const provider = value.provider as Provider;
        if (action === 'key') {
          if (Object.keys(value).some(k => !['provider', 'key'].includes(k)) ||
            typeof value.key !== 'string' || !/^[!-~]{20,512}$/.test(value.key)) throw new Error('invalid_input');
          await deps.saveKey(provider, value.key, user.username);
          return json({ ok: true, configured: true });
        }
        if (action === 'models' || action === 'test') {
          const models = await deps.models(provider);
          return json({ ok: true, models });
        }
        throw new Error('invalid_input');
      } catch (error) {
        const code = error instanceof Error ? error.message : '';
        if (code === 'invalid_input' || error instanceof SyntaxError) return json({ error: 'Datos no válidos.' }, 400);
        return json({ error: 'No se pudo completar. Revisa configuración, clave y modelo disponibles.' }, 503);
      }
    },
  };
}
