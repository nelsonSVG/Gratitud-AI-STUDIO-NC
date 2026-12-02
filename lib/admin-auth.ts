export const ADMIN_COOKIE = 'gratitud_admin';

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function createAdminToken(secret: string, user: string): Promise<string> {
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

export async function isValidAdminToken(
  token: string | undefined,
  secret: string | undefined,
  user: string | undefined
): Promise<boolean> {
  if (!token || !secret || !user) return false;
  const expected = await createAdminToken(secret, user);
  if (token.length !== expected.length) return false;

  let difference = 0;
  for (let index = 0; index < token.length; index += 1) {
    difference |= token.charCodeAt(index) ^ expected.charCodeAt(index);
  }
  return difference === 0;
}
