export const ADMIN_COOKIE = 'gratitud_admin';

/** Mapa usuario → hash scrypt con formato `scrypt:salt:hash`. */
export type AdminUsers = Record<string, string>;

export function parseAdminUsers(raw: string | undefined): AdminUsers {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const users: AdminUsers = {};
    for (const [name, hash] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof name === 'string' && name.trim() && typeof hash === 'string' && hash.trim()) {
        users[name.trim()] = hash.trim();
      }
    }
    return users;
  } catch {
    return {};
  }
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function sign(secret: string, user: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(user));
  return toHex(signature);
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index += 1) {
    difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return difference === 0;
}

export async function createAdminToken(secret: string, user: string): Promise<string> {
  return `${user}.${await sign(secret, user)}`;
}

export async function isValidAdminToken(
  token: string | undefined,
  secret: string | undefined,
  users: AdminUsers
): Promise<boolean> {
  if (!token || !secret) return false;
  const separator = token.lastIndexOf('.');
  if (separator <= 0) return false;
  const user = token.slice(0, separator);
  if (!Object.prototype.hasOwnProperty.call(users, user)) return false;
  const expected = await sign(secret, user);
  return safeEqual(token.slice(separator + 1), expected);
}
