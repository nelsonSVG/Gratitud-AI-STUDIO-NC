import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';
import {canManageUsers, hashPassword, isUserRole} from '@/lib/almas/user-auth';

export const runtime = 'nodejs';

export async function GET() {
  const session = await getSession();
  if (!canManageUsers(session?.role)) {
    return NextResponse.json({error: 'No autorizado'}, {status: 403});
  }
  const {rows} = await database().query(
    'select id, username, email, name, role, active, created_at, last_login_at from app_users order by created_at asc',
  );
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!canManageUsers(session?.role)) {
    return NextResponse.json({error: 'No autorizado'}, {status: 403});
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Datos inválidos.'}, {status: 400});
  }

  const username = typeof body.username === 'string' ? body.username.trim().toLowerCase() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const role = body.role;
  const password = typeof body.password === 'string' ? body.password : '';

  if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
    return NextResponse.json({error: 'El usuario debe tener entre 3 y 40 caracteres: letras, números, punto, guion o guion bajo.'}, {status: 400});
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({error: 'Escribe un correo válido.'}, {status: 400});
  }
  if (!name) {
    return NextResponse.json({error: 'Escribe un nombre.'}, {status: 400});
  }
  if (!isUserRole(role)) {
    return NextResponse.json({error: 'Elige un rol válido.'}, {status: 400});
  }
  if (role === 'owner' && session?.role !== 'owner') {
    return NextResponse.json({error: 'Solo el propietario puede crear otro propietario.'}, {status: 403});
  }
  if (password.length < 8) {
    return NextResponse.json({error: 'La contraseña debe tener al menos 8 caracteres.'}, {status: 400});
  }

  try {
    const {rows} = await database().query<{id: string}>(
      'insert into app_users (username, email, name, role, password_hash) values ($1, lower($2), $3, $4, $5) returning id',
      [username, email, name, role, hashPassword(password)],
    );
    return NextResponse.json({ok: true, id: rows[0]?.id});
  } catch {
    return NextResponse.json({error: 'Ese usuario o correo ya está registrado.'}, {status: 409});
  }
}
