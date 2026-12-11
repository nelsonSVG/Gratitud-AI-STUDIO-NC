import { getSession } from '@/lib/almas/session';
import {
  listAdminNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  unreadNotificationCount,
} from '@/lib/admin-notifications';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

async function authorized() {
  const user = await getSession();
  if (!user) return { error: Response.json({ error: 'No autorizado.' }, { status: 401 }) };
  if (!['owner', 'admin'].includes(user.role)) {
    return { error: Response.json({ error: 'Sin permisos.' }, { status: 403 }) };
  }
  return { user };
}

export async function GET(request: Request) {
  const access = await authorized();
  if (access.error) return access.error;

  const full = new URL(request.url).searchParams.get('full') === '1';
  const unread = await unreadNotificationCount();
  if (!full) return Response.json({ unread });

  return Response.json({ unread, items: await listAdminNotifications(100) });
}

export async function POST(request: Request) {
  const access = await authorized();
  if (access.error) return access.error;

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Origen no permitido.' }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(await request.text());
    if (!parsed || typeof parsed !== 'object') throw new Error('bad');
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: 'Solicitud no válida.' }, { status: 400 });
  }

  if (body.all === true) {
    const updated = await markAllNotificationsRead();
    return Response.json({ ok: true, updated, unread: 0 });
  }

  const id = typeof body.id === 'string' ? body.id : '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return Response.json({ error: 'Notificación no válida.' }, { status: 400 });
  }

  await markNotificationRead(id);
  return Response.json({ ok: true, unread: await unreadNotificationCount() });
}
