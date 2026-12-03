import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {ADMIN_COOKIE, ADMIN_TTL_MS, adminConfigured, createAdminToken} from '@/lib/almas/admin-auth';
import {verifyPassword} from '@/lib/almas/user-auth';

export const runtime = 'nodejs';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const attempts = new Map<string, {count: number; reset: number}>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.reset < now) {
    attempts.set(key, {count: 1, reset: now + WINDOW_MS});
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({error: 'El panel no está configurado.'}, {status: 503});
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'desconocida';
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Datos inválidos.'}, {status: 400});
  }

  const username = typeof body.username === 'string' ? body.username.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!/^[a-z0-9._-]{3,40}$/.test(username) || !password) {
    return NextResponse.json({error: 'Escribe tu usuario y contraseña.'}, {status: 400});
  }
  if (isRateLimited(`${ip}:${username}`)) {
    return NextResponse.json({error: 'Demasiados intentos. Espera unos minutos.'}, {status: 429});
  }

  const {rows} = await database().query<{id: string; role: string; password_hash: string}>(
    'select id, role, password_hash from app_users where lower(username) = lower($1) and active = true',
    [username],
  );
  const user = rows[0];
  if (!user || !verifyPassword(password, user.password_hash)) {
    return NextResponse.json({error: 'Usuario o contraseña incorrectos.'}, {status: 401});
  }

  await database().query('update app_users set last_login_at = now() where id = $1', [user.id]);

  const token = await createAdminToken(
    {userId: String(user.id), role: user.role},
    process.env.ALMAS_ADMIN_SESSION_SECRET as string,
  );
  const response = NextResponse.json({ok: true});
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: Math.floor(ADMIN_TTL_MS / 1000),
  });
  return response;
}
