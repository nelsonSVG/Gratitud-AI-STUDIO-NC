import { NextResponse } from 'next/server';
import { getSession } from '@/lib/almas/session';
import {
  HeaderCtaValidationError,
  getHeaderCta,
  saveHeaderCta,
} from '@/lib/site-settings';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const WRITE_ROLES = ['owner', 'admin'];

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  return NextResponse.json({ headerCta: await getHeaderCta() });
}

export async function PUT(request: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  if (!WRITE_ROLES.includes(user.role)) {
    return NextResponse.json({ error: 'Solo propietario o administrador pueden cambiar el botón.' }, { status: 403 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Datos inválidos.' }, { status: 400 });
  }

  try {
    const headerCta = await saveHeaderCta(payload, user.username);
    return NextResponse.json({ headerCta });
  } catch (error) {
    if (error instanceof HeaderCtaValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error('No se pudo guardar el botón del encabezado', error);
    return NextResponse.json({ error: 'No se pudo guardar el cambio.' }, { status: 500 });
  }
}
