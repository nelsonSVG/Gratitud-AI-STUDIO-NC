import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';
import {canManageTargetUser, canManageUsers, hashPassword, isUserRole} from '@/lib/almas/user-auth';

export const runtime = 'nodejs';

export async function PATCH(request: Request, context: {params: Promise<{id: string}>}) {
  const session = await getSession();
  if (!canManageUsers(session?.role)) {
    return NextResponse.json({error: 'No autorizado'}, {status: 403});
  }

  const {id} = await context.params;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Datos inválidos.'}, {status: 400});
  }

  const {rows} = await database().query<{id: string; role: string; active: boolean}>(
    'select id, role, active from app_users where id = $1',
    [id],
  );
  const target = rows[0];
  if (!target) return NextResponse.json({error: 'Usuario no encontrado.'}, {status: 404});
  if (!canManageTargetUser(session?.role, target.role)) {
    return NextResponse.json({error: 'Solo el propietario puede modificar otra cuenta propietaria.'}, {status: 403});
  }

  const isSelf = target.id === session?.id;
  const updates: string[] = [];
  const values: unknown[] = [];
  let index = 1;

  if (typeof body.name === 'string' && body.name.trim()) {
    updates.push(`name = $${index++}`);
    values.push(body.name.trim().slice(0, 120));
  }

  if (isUserRole(body.role)) {
    if (body.role === 'owner' && session?.role !== 'owner') {
      return NextResponse.json({error: 'Solo el propietario puede asignar ese rol.'}, {status: 403});
    }
    if (isSelf && body.role !== target.role) {
      return NextResponse.json({error: 'No puedes cambiar tu propio rol.'}, {status: 400});
    }
    updates.push(`role = $${index++}`);
    values.push(body.role);
  }

  if (typeof body.active === 'boolean') {
    if (isSelf && body.active === false) {
      return NextResponse.json({error: 'No puedes desactivar tu propia cuenta.'}, {status: 400});
    }
    updates.push(`active = $${index++}`);
    values.push(body.active);
  }

  if (typeof body.password === 'string') {
    if (body.password.length < 8) {
      return NextResponse.json({error: 'La contraseña debe tener al menos 8 caracteres.'}, {status: 400});
    }
    updates.push(`password_hash = $${index++}`);
    values.push(hashPassword(body.password));
  }

  if (!updates.length) {
    return NextResponse.json({error: 'Nada que actualizar.'}, {status: 400});
  }

  values.push(id);
  const ownerGuard = session?.role === 'admin' ? " and role <> 'owner'" : '';
  const result = await database().query(
    `update app_users set ${updates.join(', ')} where id = $${index}${ownerGuard}`,
    values,
  );
  if (!result.rowCount) {
    return NextResponse.json({error: 'No se pudo actualizar el usuario.'}, {status: 403});
  }
  return NextResponse.json({ok: true});
}
