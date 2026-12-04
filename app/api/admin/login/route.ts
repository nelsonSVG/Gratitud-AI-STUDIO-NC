import { NextRequest, NextResponse } from 'next/server';
import { scryptSync, timingSafeEqual } from 'node:crypto';
import { ADMIN_COOKIE, createAdminToken, parseAdminUsers } from '@/lib/admin-auth';

export const runtime = 'nodejs';

interface LoginBody {
  username?: unknown;
  password?: unknown;
}

function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split(':');
  if (scheme !== 'scrypt' || !salt || !hash) return false;

  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

export async function POST(req: NextRequest) {
  const users = parseAdminUsers(process.env.ADMIN_USERS);
  if (process.env.ADMIN_USER && process.env.ADMIN_PASSWORD_HASH && !users[process.env.ADMIN_USER]) {
    users[process.env.ADMIN_USER] = process.env.ADMIN_PASSWORD_HASH;
  }
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (Object.keys(users).length === 0 || !secret) {
    return NextResponse.json({ error: 'Administración no configurada.' }, { status: 503 });
  }

  const body = (await req.json().catch(() => null)) as LoginBody | null;
  const username = typeof body?.username === 'string' ? body.username.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!username || !password) {
    return NextResponse.json({ error: 'Completa usuario y contraseña.' }, { status: 400 });
  }

  const passwordHash = users[username];
  const isValid = Boolean(passwordHash) && verifyPassword(password, passwordHash);
  if (!isValid) {
    return NextResponse.json({ error: 'Usuario o contraseña incorrectos.' }, { status: 401 });
  }

  const token = await createAdminToken(secret, username);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8,
  });
  return response;
}
