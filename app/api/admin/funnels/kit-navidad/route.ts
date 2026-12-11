import { getSession } from '@/lib/almas/session';
import { listVersions, normalizeConfig, saveDraft, publishVersion } from '@/lib/funnel/store';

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

export async function GET() {
  const access = await authorized();
  if (access.error) return access.error;
  return Response.json({ versions: await listVersions('kit-navidad') });
}

export async function POST(request: Request) {
  const access = await authorized();
  if (access.error) return access.error;
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Origen no permitido.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return Response.json({ error: 'Solicitud no válida.' }, { status: 400 });
  }

  const input = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const action = input.action;

  if (action === 'draft') {
    const draft = await saveDraft('kit-navidad', normalizeConfig(input.config), access.user.username);
    if (!draft) return Response.json({ error: 'Funnel no encontrado.' }, { status: 404 });
    return Response.json({ draft }, { status: 201 });
  }

  if (action === 'publish') {
    const version = Number(input.version);
    if (!Number.isInteger(version) || version < 1) {
      return Response.json({ error: 'Versión no válida.' }, { status: 400 });
    }
    const published = await publishVersion('kit-navidad', version, access.user.username);
    if (!published) return Response.json({ error: 'Versión no encontrada.' }, { status: 404 });
    return Response.json({ ok: true, version });
  }

  return Response.json({ error: 'Acción no válida.' }, { status: 400 });
}
