const encoder = new TextEncoder();

export const ADMIN_COOKIE = 'magia_admin';
export const ADMIN_TTL_MS = 8 * 60 * 60 * 1000;

export type SessionPayload = {userId: string; role: string};

export function adminConfigured(): boolean {
  return Boolean(process.env.ALMAS_ADMIN_SESSION_SECRET);
}

function toHex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function hmac(data: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    {name: 'HMAC', hash: 'SHA-256'},
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return toHex(new Uint8Array(signature));
}

export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function createAdminToken(payload: SessionPayload, secret: string): Promise<string> {
  const expires = String(Date.now() + ADMIN_TTL_MS);
  const data = `${payload.userId}.${payload.role}.${expires}`;
  return `${data}.${await hmac(data, secret)}`;
}

export async function verifyAdminToken(
  token: string | undefined,
  secret: string,
): Promise<SessionPayload | null> {
  if (!token || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 4) return null;
  const [userId, role, expires, signature] = parts;
  const expiresAt = Number(expires);
  if (!userId || !role || !Number.isFinite(expiresAt) || expiresAt < Date.now()) return null;
  const expected = await hmac(`${userId}.${role}.${expires}`, secret);
  if (!safeEqual(expected, signature)) return null;
  return {userId, role};
}
