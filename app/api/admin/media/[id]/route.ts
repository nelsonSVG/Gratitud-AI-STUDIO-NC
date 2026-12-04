import { NextRequest, NextResponse } from 'next/server';
import { del } from '@vercel/blob';
import { getSession } from '@/lib/almas/session';
import { canEditSettings } from '@/lib/almas/user-auth';
import { database } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  if (!canEditSettings(user.role)) {
    return NextResponse.json({ error: 'Sin permisos para editar medios' }, { status: 403 });
  }

  const { id } = await params;
  if (!id) return NextResponse.json({ error: 'Falta el identificador' }, { status: 400 });

  const found = await database().query<{ url: string; alt: string }>(
    'select url, alt from shared.media_assets where id = $1',
    [id]
  );
  const asset = found.rows[0];
  if (!asset) return NextResponse.json({ error: 'No encontrado' }, { status: 404 });

  try {
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      await del(asset.url, { token: process.env.BLOB_READ_WRITE_TOKEN });
    }
  } catch (error) {
    console.warn('No se pudo borrar el blob, se elimina el registro igual:', error);
  }

  await database().query('delete from shared.media_assets where id = $1', [id]);
  await database().query(
    `insert into shared.audit_log (actor, action, entity, entity_id, diff)
     values ($1,'media.delete','media_asset',$2,$3::jsonb)`,
    [user.username, id, JSON.stringify({ alt: asset.alt, url: asset.url })]
  );

  return NextResponse.json({ deleted: true });
}
