import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';
import {hashPassword, verifyPassword} from '@/lib/almas/user-auth';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({error: 'No autorizado'}, {status: 401});
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Datos inválidos.'}, {status: 400});
  }

  const current = typeof body.current === 'string' ? body.current : '';
  const next = typeof body.next === 'string' ? body.next : '';
  if (next.length < 8) {
    return NextResponse.json({error: 'La nueva contraseña debe tener al menos 8 caracteres.'}, {status: 400});
  }

  const {rows} = await database().query<{password_hash: string}>(
    'select password_hash from app_users where id = $1 and active = true',
    [session.id],
  );
  if (!rows[0] || !verifyPassword(current, rows[0].password_hash)) {
    return NextResponse.json({error: 'La contraseña actual no coincide.'}, {status: 400});
  }

  await database().query('update app_users set password_hash = $1 where id = $2', [hashPassword(next), session.id]);
  return NextResponse.json({ok: true});
}
