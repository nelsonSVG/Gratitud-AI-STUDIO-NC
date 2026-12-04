import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { getSession } from '@/lib/almas/session';
import { canEditSettings } from '@/lib/almas/user-auth';
import { database } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const BRANDS = new Set(['gratitud', 'almas', 'shared']);

function slugifyFilename(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return base || 'imagen';
}

async function requireUser() {
  const user = await getSession();
  if (!user) return { error: NextResponse.json({ error: 'No autorizado' }, { status: 401 }) };
  if (!canEditSettings(user.role)) {
    return { error: NextResponse.json({ error: 'Sin permisos para editar medios' }, { status: 403 }) };
  }
  return { user };
}

export async function GET(request: NextRequest) {
  const auth = await requireUser();
  if (auth.error) return auth.error;

  const brand = request.nextUrl.searchParams.get('brand');
  const search = request.nextUrl.searchParams.get('q')?.trim() ?? '';

  const params: unknown[] = [];
  const where: string[] = [];

  if (brand && BRANDS.has(brand)) {
    params.push(brand);
    where.push(`brand = $${params.length}`);
  }

  if (search) {
    params.push(`%${search.toLowerCase()}%`);
    where.push(`(lower(alt) like $${params.length} or lower(pathname) like $${params.length})`);
  }

  const result = await database().query(
    `select id, url, pathname, mime_type, bytes, width, height, alt, brand, kind, uploaded_by, created_at
       from shared.media_assets
      ${where.length ? `where ${where.join(' and ')}` : ''}
      order by created_at desc
      limit 200`,
    params
  );

  return NextResponse.json({ media: result.rows });
}

export async function POST(request: NextRequest) {
  const auth = await requireUser();
  if (auth.error) return auth.error;
  const user = auth.user;

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: 'El almacenamiento de imágenes no está configurado.' },
      { status: 503 }
    );
  }

  const form = await request.formData();
  const file = form.get('file');
  const alt = String(form.get('alt') ?? '').trim();
  const brandRaw = String(form.get('brand') ?? 'shared').trim();
  const brand = BRANDS.has(brandRaw) ? brandRaw : 'shared';

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Adjunta una imagen válida.' }, { status: 400 });
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: 'Formato no permitido. Usa JPG, PNG, WebP o AVIF.' },
      { status: 415 }
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'La imagen supera 5 MB.' }, { status: 413 });
  }
  if (!alt) {
    return NextResponse.json(
      { error: 'Escribe un texto alternativo para accesibilidad.' },
      { status: 400 }
    );
  }

  const pathname = `media/${brand}/${Date.now()}-${slugifyFilename(file.name)}`;

  try {
    const blob = await put(pathname, file, {
      access: 'public',
      addRandomSuffix: true,
      contentType: file.type,
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });

    const result = await database().query(
      `insert into shared.media_assets
        (url, pathname, mime_type, bytes, alt, brand, kind, uploaded_by)
       values ($1,$2,$3,$4,$5,$6,'image',$7)
       returning id, url, pathname, mime_type, bytes, width, height, alt, brand, kind, uploaded_by, created_at`,
      [blob.url, blob.pathname, file.type, file.size, alt, brand, user.username]
    );

    await database().query(
      `insert into shared.audit_log (actor, action, entity, entity_id, diff)
       values ($1,'media.upload','media_asset',$2,$3::jsonb)`,
      [user.username, result.rows[0].id, JSON.stringify({ brand, alt, pathname: blob.pathname })]
    );

    return NextResponse.json({ asset: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error('Error subiendo imagen:', error);
    return NextResponse.json(
      { error: 'No se pudo subir la imagen. Intenta de nuevo.' },
      { status: 500 }
    );
  }
}
